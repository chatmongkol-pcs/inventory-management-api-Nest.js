import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StockInDto } from './dto/stock-in.dto';
import { StockOutDto } from './dto/stock-out.dto';

@Injectable()
export class StockTransactionsService {
  constructor(private prisma: PrismaService) {}

  async stockIn(dto: StockInDto, userId: number) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new NotFoundException(`ไม่พบสินค้า id: ${dto.productId}`);
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedProduct = await tx.product.update({
        where: { id: dto.productId },
        data: {
          quantity: { increment: dto.quantity },
        },
      });

      const transaction = await tx.stockTransaction.create({
        data: {
          productId: dto.productId,
          userId,
          type: 'IN',
          quantity: dto.quantity,
          note: dto.note,
        },
        include: {
          product: { select: { id: true, name: true, sku: true } },
          user: { select: { id: true, name: true } },
        },
      });

      return {
        transaction,
        currentStock: updatedProduct.quantity,
      };
    });
  }

  async stockOut(dto: StockOutDto, userId: number) {
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new NotFoundException(`ไม่พบสินค้า id: ${dto.productId}`);
    }

    if (product.quantity < dto.quantity) {
      throw new BadRequestException(
        `สินค้าคงเหลือไม่เพียงพอ (คงเหลือ: ${product.quantity}, ต้องการเบิก: ${dto.quantity})`,
      );
    }

    return this.prisma.$transaction(async (tx) => {
      // ใช้ updateMany + where quantity >= dto.quantity เพื่อป้องกัน Race Condition
      // ระดับ database จริง ไม่ใช่แค่เช็คใน application layer เท่านั้น
      const updateResult = await tx.product.updateMany({
        where: {
          id: dto.productId,
          quantity: { gte: dto.quantity },
        },
        data: {
          quantity: { decrement: dto.quantity },
        },
      });

      if (updateResult.count === 0) {
        throw new BadRequestException(
          'สินค้าคงเหลือไม่เพียงพอ (อาจมีการทำรายการอื่นพร้อมกัน กรุณาลองใหม่)',
        );
      }

      const updatedProduct = await tx.product.findUniqueOrThrow({
        where: { id: dto.productId },
      });

      const transaction = await tx.stockTransaction.create({
        data: {
          productId: dto.productId,
          userId,
          type: 'OUT',
          quantity: dto.quantity,
          note: dto.note,
        },
        include: {
          product: { select: { id: true, name: true, sku: true } },
          user: { select: { id: true, name: true } },
        },
      });

      return {
        transaction,
        currentStock: updatedProduct.quantity,
      };
    });
  }
}