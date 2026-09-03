import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';

const productInclude = {
  category: { select: { id: true, name: true } },
  supplier: { select: { id: true, name: true } },
  unit: { select: { id: true, name: true } },
};

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProductDto) {
    const existing = await this.prisma.product.findUnique({
      where: { sku: dto.sku },
    });

    if (existing) {
      throw new ConflictException('รหัสสินค้า (SKU) นี้ถูกใช้งานแล้ว');
    }

    await this.validateRelations(dto.categoryId, dto.supplierId, dto.unitId);

    return this.prisma.product.create({
      data: dto,
      include: productInclude,
    });
  }

  async findAll(query: QueryProductDto) {
    const {
      page = 1,
      limit = 10,
      search,
      categoryId,
      supplierId,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      ...(search && {
        OR: [
          { name: { contains: search } },
          { sku: { contains: search } },
        ],
      }),
      ...(categoryId && { categoryId }),
      ...(supplierId && { supplierId }),
    };

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: productInclude,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: productInclude,
    });

    if (!product) {
      throw new NotFoundException(`ไม่พบสินค้า id: ${id}`);
    }

    return product;
  }

  async update(id: number, dto: UpdateProductDto) {
    await this.findOne(id);

    if (dto.sku) {
      const existing = await this.prisma.product.findUnique({
        where: { sku: dto.sku },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException('รหัสสินค้า (SKU) นี้ถูกใช้งานแล้ว');
      }
    }

    if (dto.categoryId || dto.supplierId || dto.unitId) {
      await this.validateRelations(dto.categoryId, dto.supplierId, dto.unitId);
    }

    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: productInclude,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      await this.prisma.product.delete({ where: { id } });
      return { message: 'ลบสินค้าสำเร็จ' };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new BadRequestException(
          'ไม่สามารถลบสินค้านี้ได้ เนื่องจากมีประวัติการรับ-จ่ายสินค้าอยู่',
        );
      }
      throw error;
    }
  }

  private async validateRelations(
    categoryId?: number,
    supplierId?: number,
    unitId?: number,
  ) {
    if (categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: categoryId },
      });
      if (!category) {
        throw new BadRequestException(`ไม่พบหมวดหมู่ id: ${categoryId}`);
      }
    }

    if (supplierId) {
      const supplier = await this.prisma.supplier.findUnique({
        where: { id: supplierId },
      });
      if (!supplier) {
        throw new BadRequestException(`ไม่พบซัพพลายเออร์ id: ${supplierId}`);
      }
    }

    if (unitId) {
      const unit = await this.prisma.unit.findUnique({
        where: { id: unitId },
      });
      if (!unit) {
        throw new BadRequestException(`ไม่พบหน่วยนับ id: ${unitId}`);
      }
    }
  }
}