import { IsNumber, IsPositive, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class StockOutDto {
  @ApiProperty({ example: 1, description: 'รหัสสินค้า' })
  @Type(() => Number)
  @IsNumber()
  productId!: number;

  @ApiProperty({ example: 5, description: 'จำนวนที่เบิกออก' })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  quantity!: number;

  @ApiPropertyOptional({ example: 'ขายหน้าร้าน' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;
}