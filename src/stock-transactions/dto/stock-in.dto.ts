import { IsNumber, IsPositive, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class StockInDto {
  @ApiProperty({ example: 1, description: 'รหัสสินค้า' })
  @Type(() => Number)
  @IsNumber()
  productId!: number;

  @ApiProperty({ example: 50, description: 'จำนวนที่รับเข้า' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  quantity!: number;

  @ApiPropertyOptional({ example: 'รับสินค้าจากซัพพลายเออร์ล็อตใหม่' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;
}