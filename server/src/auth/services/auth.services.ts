import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { authDto } from '../dto/auth.dto';
import bcrypt from 'node_modules/bcryptjs';
@Injectable()
export class authServices {
    constructor(private readonly prisma: PrismaService) { }
    // user register 
    async userRegister(userdata: authDto) {
        try {
            const hashedPassword = await bcrypt.hash(userdata.password, 10);
            return await this.prisma.user.create({
                data: {
                    ...userdata,
                    password: hashedPassword
                }
            })
        } catch (error) {
            console.log(error);
            if (error.code === 'P2002') {
                return new BadRequestException({ msg: "Email already Exists" })
            }

        }
    }

    async getAllUserEmailsAndPasswords() {
        return await this.prisma.user.findMany({
            select: {
                email: true,
                password: true,
            },
        });
    };

    async getUserByEmail(email: string) {
        return await this.prisma.user.findUnique({
            where: { email },
        });
    }

}