import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CouponService } from './coupon.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponFactoryService } from './factory/coupon.factory';
import { Auth, User } from '@models/common/decorators';
import { message } from '@models/common/constant';

@Controller('coupon')
@Auth(["admin", "Seller"])
export class CouponController {
  constructor(private readonly couponService: CouponService, private readonly couponFactoryService: CouponFactoryService) { }

  @Post()
  async create(@Body() createCouponDto: CreateCouponDto, @User() user: any) {
    const coupon = this.couponFactoryService.createCoupon(createCouponDto, user);
    const createdCoupon = await this.couponService.create(coupon)
    return { data: createdCoupon, message: message.Coupon.created }
  }

  @Get()
  async findAll() {
    return this.couponService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.couponService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCouponDto: UpdateCouponDto) {
    return this.couponService.update(+id, updateCouponDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.couponService.remove(+id);
  }
}
