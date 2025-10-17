import {
  Body,
  Controller,
  Post,
  UseGuards,
  ValidationPipe,
  Request
} from '@nestjs/common';
import { authDto } from '../dto/auth.dto';
import { authServices } from '../services/auth.services';
import { AuthtokenService } from '../services/auth.token.service';
import { AuthGuard } from '@nestjs/passport';
@Controller('auth')
export class authController {
  constructor(
    private readonly authservice: authServices,
    private readonly  authtokenservice: AuthtokenService,
  ) {}
  // user register

  @Post('/register')
  register(@Body(ValidationPipe) register: authDto) {
    return this.authservice.userRegister(register);
  };

  @UseGuards(AuthGuard('local'))
  @Post('/login')
  async loginUsers(@Request() req:any) {
    console.log(req, 'request login');
    
    const token = await this.authtokenservice.generateToken(req.user.id);
    return {
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
      },
      access_token: token,
    };
  }
}
