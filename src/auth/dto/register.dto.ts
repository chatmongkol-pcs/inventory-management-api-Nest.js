import { IsEmail,IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
    @ApiProperty({ example: 'John Doe'})
    @IsString()
    @IsNotEmpty()
    name!: string;

    @ApiProperty({ example: 'chatmongkol.pcs@gmail.com'})
    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @ApiProperty({ example: 'password123'})
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password!: string;

    @ApiProperty({ example: 2, description: 'roleId ที่มีอยู่แล้วในระบบ' })
    @IsNotEmpty()
    roleId!: number;
}