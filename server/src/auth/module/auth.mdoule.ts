import { Module } from '@nestjs/common';
import { authController } from '../controller/auth.controller';
import { authServices } from '../services/auth.services';
import { AuthtokenService } from '../services/auth.token.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { PassportLocalStrategy } from '../strategy/passport.strategy.local';
import { Jwtstrategy } from '../strategy/passport.strategy.jwt';

@Module({
    imports:[PassportModule,JwtModule.register({
        secret:"Key",
        signOptions:{
            expiresIn:"25m"
        }
    }) ],
    controllers:[authController],
    providers:[authServices, AuthtokenService, PassportLocalStrategy, Jwtstrategy],
    exports:[]
})

export class authmodule{}