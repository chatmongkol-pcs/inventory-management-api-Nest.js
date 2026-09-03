import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const [
      totalProducts,
      totalSuppliers,
      lowStockProducts,
      stockInSum,
      stockOutSum,
    ] = await Promise.all([
      // จำนวนสินค้าทั้งหมด
      this.prisma.product.count(),

      // จำนวน Supplier ทั้งหมด
      this.prisma.supplier.count(),

      // สินค้าใกล้หมด (quantity <= minStock) — ต้องใช้ raw query เพราะเทียบ column กับ column
      this.prisma.$queryRaw
       < { id: number; name: string; sku: string; quantity: number; minStock: number }[]
      >`
        SELECT id, name, sku, quantity, min_stock as minStock
        FROM products
        WHERE quantity <= min_stock
        ORDER BY quantity ASC
      `,

      // ยอดรับเข้ารวมเดือนนี้
      this.prisma.stockTransaction.aggregate({
        where: {
          type: 'IN',
          createdAt: { gte: startOfMonth, lt: startOfNextMonth },
        },
        _sum: { quantity: true },
      }),

      // ยอดเบิกออกรวมเดือนนี้
      this.prisma.stockTransaction.aggregate({
        where: {
          type: 'OUT',
          createdAt: { gte: startOfMonth, lt: startOfNextMonth },
        },
        _sum: { quantity: true },
      }),
    ]);

    return {
      totalProducts,
      totalSuppliers,
      lowStock: {
        count: lowStockProducts.length,
        items: lowStockProducts,
      },
      currentMonth: {
        stockIn: stockInSum._sum.quantity ?? 0,
        stockOut: stockOutSum._sum.quantity ?? 0,
      },
    };
  }
}