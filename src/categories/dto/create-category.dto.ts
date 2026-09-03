import { IsString, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'เครื่องดื่ม' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;
}
