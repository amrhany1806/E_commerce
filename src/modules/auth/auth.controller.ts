import { Body, Controller, Delete, Get, Param, Patch, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/register.dto';
import { AuthFactoryService } from './factory';
import { LoginDTO } from './dto/login.dto';

@Controller('auth')

export class AuthController {
  constructor(private readonly authService: AuthService, private readonly authfactoryservice: AuthFactoryService) { }


  @Post('/register')
  async register(@Body() registerDto: RegisterDTO) {
    const customer = await this.authfactoryservice.createCustomer(registerDto)
    const createdCustomer = await this.authService.Register(customer);
    return { message: "created register successfully", success: true, data: createdCustomer }
  };

  @Post("/login")
  async login(@Body() loginDTO: LoginDTO) {

    const token = await this.authService.login(loginDTO);

    return { message: "login successfully", success: true, data: { token } }
  }


}
