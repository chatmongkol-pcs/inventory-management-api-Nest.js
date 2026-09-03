import {IsEmail, IsNotEmpty, IsString, MinLength,IsNumber} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'สมหญิง รักงาน' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'somying@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiProperty({ example: 2 })
  @IsNumber()
  roleId!: number;
}