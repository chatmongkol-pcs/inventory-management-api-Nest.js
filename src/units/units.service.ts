import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@Injectable()
export class UnitsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUnitDto) {
    const existing = await this.prisma.unit.findUnique({
      where: { name: dto.name },
    });

    if (existing) {
      throw new ConflictException('มีหน่วยนับนี้อยู่แล้ว');
    }

    return this.prisma.unit.create({ data: dto });
  }

  async findAll() {
    return this.prisma.unit.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    });
  }

  async findOne(id: number) {
    const unit = await this.prisma.unit.findUnique({
      where: { id },
      include: {
        _count: { select: { products: true } },
      },
    });

    if (!unit) {
      throw new NotFoundException(`ไม่พบหน่วยนับ id: ${id}`);
    }

    return unit;
  }

  async update(id: number, dto: UpdateUnitDto) {
    await this.findOne(id);

    if (dto.name) {
      const existing = await this.prisma.unit.findUnique({
        where: { name: dto.name },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException('มีหน่วยนับนี้อยู่แล้ว');
      }
    }

    return this.prisma.unit.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    try {
      await this.prisma.unit.delete({ where: { id } });
      return { message: 'ลบหน่วยนับสำเร็จ' };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new BadRequestException(
          'ไม่สามารถลบหน่วยนับนี้ได้ เนื่องจากมีสินค้าอ้างอิงอยู่',
        );
      }
      throw error;
    }
  }
}