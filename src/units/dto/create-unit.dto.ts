import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUnitDto {
  @ApiProperty({ example: 'ชิ้น' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name!: string;
}