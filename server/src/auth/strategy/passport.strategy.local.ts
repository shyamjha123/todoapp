
// login stategy check user in database or not and return jwt  token 

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";

import bcrypt from 'node_modules/bcryptjs';
import { authServices } from "../services/auth.services";

@Injectable()
export class PassportLocalStrategy extends PassportStrategy(Strategy) {

    constructor(private readonly userService: authServices) {
        super({ usernameField: 'email' });
    }

    //   // REQUIRED: must be implemented
    async validate(email: string, password: string) {
        console.log('Login attempt:', email, password);
         
        console.log('dffdffdf');
        const user = await this.userService.getUserByEmail(email);
        console.log('====================================');
        console.log(user, 'user');
        console.log('====================================');

        if (!user) {
            console.log('dffdffdf');

            throw new UnauthorizedException("User not found");
        }

        // password verify 
        const isPasswordValid = await bcrypt.compare(password, user.password);
        console.log(isPasswordValid,'isPasswordValid');
        
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        return user; 
    }


}