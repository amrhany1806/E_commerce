import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDTO } from './dto/register.dto';
import { CustomerRepository } from '@models/index';
import { Customer } from './entities/auth.entity';
import { SendMail } from '@models/common/helpers';
import { LoginDTO } from './dto/login.dto';
import * as bcrypt from "bcrypt";
import { ConfigService } from '@nestjs/config';
import { JwtService } from "@nestjs/jwt";
import { UserRepository } from './../../models/common/helpers/user.repo';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly customerRepository: CustomerRepository,
    private readonly UserRepository: UserRepository,
    private readonly jwtService: JwtService
  ) { }

  async Register(customer: Customer) {
    const customerExist = await this.customerRepository.getOne({ email: customer.email })

    if (customerExist) {
      throw new ConflictException("user already exist")
    }
    const createdCustomer = await this.customerRepository.create(customer)

    await SendMail({
      to: customer.email, subject: "confirm your email", html: `<h1>your otp is ${customer.otp}</h1>`
    });
    const { password, otp, otpExpiry, ...customerObj } = JSON.parse(JSON.stringify(createdCustomer))

    return customerObj as Customer;
  }


  async login(loginDTO: LoginDTO) {
    const customerExist = await this.UserRepository.getOne({ email: loginDTO.email })

    const match = await bcrypt.compare(loginDTO.password, customerExist?.password || "cux")


    if (!customerExist) {
      throw new UnauthorizedException("invaild Credentials")
    }
    if (!match) {
      throw new UnauthorizedException("invalid Credentials")
    }

    const token = this.jwtService.sign({ _id: customerExist._id, role: "Customer", email: customerExist.email }, { secret: this.configService.get("access").jwt_secret, expiresIn: "1d" }
    );
    return token;
  }
}
