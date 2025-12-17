import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponRepository } from '@models/index';
import { message } from '@models/common/constant';

@Injectable()
export class CouponService {
  constructor(private readonly couponRepository: CouponRepository) { }
  async create(createCouponDto: CreateCouponDto) {
    const couponExist = await this.couponRepository.getOne({ code: createCouponDto.code, active: true })

    if (couponExist)
      throw new ConflictException(message.Coupon.alreadyExist)

    return await this.couponRepository.create({ ...createCouponDto, assignedTo: createCouponDto.assignedTo.map((id) => ({ customerId: id, count: 0 })) })
  }

  findAll() {
    return `This action returns all coupon`;
  }

  findOne(id: number) {
    return `This action returns a #${id} coupon`;
  }

  update(id: number, updateCouponDto: UpdateCouponDto) {
    return `This action updates a #${id} coupon`;
  }

  remove(id: number) {
    return `This action removes a #${id} coupon`;
  }
}
