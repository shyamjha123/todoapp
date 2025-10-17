import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class AuthtokenService {
  constructor(private readonly jwtService: JwtService, private prisma: PrismaService) {}
   

  // Generate JWT token for a user by fetching from Prisma
  async generateToken(userId: number) {
    console.log('fdfdfdf');
    // Fetch user from Prisma
    const user:any = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    // Sign JWT with id, name, email
    return this.jwtService.sign(user);
  }
  
}
