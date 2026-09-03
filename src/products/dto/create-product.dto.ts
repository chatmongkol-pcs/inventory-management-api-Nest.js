import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  Min,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProductDto {
  @ApiProperty({ example: 'กาแฟดริป Original' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name!: string;

  @ApiProperty({ example: 'CFE-001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  sku!: string;

  @ApiProperty({ example: 65.5 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  price!: number;

  @ApiProperty({ example: 0, description: 'จำนวนเริ่มต้น (ปกติเริ่มที่ 0 แล้วใช้ Stock In เพิ่ม)' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  quantity!: number;

  @ApiProperty({ example: 10, description: 'จำนวนขั้นต่ำก่อนแจ้งเตือนสินค้าใกล้หมด' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  minStock!: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  categoryId!: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  supplierId!: number;

  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsNumber()
  unitId!: number;
}