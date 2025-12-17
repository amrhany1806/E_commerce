import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { AuthGuard } from '@models/common/guards/auth.guard';
import { RolesGuard } from '@models/common/guards';
import { Public, Roles } from '@models/common/decorators';

@Controller('customer')
@UseGuards(AuthGuard, RolesGuard)
@Roles(['Admin'])
export class CustomerController {
  constructor(private readonly customerService: CustomerService) { }

  @Get()
  @Public()
  getProfile(@Request() req: any) {
    return { message: "done", success: true, data: { user: req.user } }
  }

}
