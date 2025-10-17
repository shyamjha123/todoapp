
import { } from '@nestjs/common';
import { IsEmail, IsNotEmpty, IsEnum } from 'class-validator';
import { Role } from 'generated/prisma';
// user register dto 

export class authDto {
    @IsNotEmpty()
    name: string;
    @IsEmail()
    @IsNotEmpty()
    email: string;
    @IsNotEmpty()
    password: string;
    @IsNotEmpty()
    @IsEnum(Role, {
        message: 'Role must be either ADMIN or USER',
    })
    role: Role;  // Prisma enum type use kar lo
}