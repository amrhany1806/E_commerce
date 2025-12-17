import { CreateCouponDto } from "../dto/create-coupon.dto";
import { Coupon } from "../entities/coupon.entity";

export class CouponFactoryService {
    createCoupon(createCouponDto: CreateCouponDto, user: any) {
        const coupon = new Coupon()

        coupon.code = createCouponDto.code
        coupon.discountAmount = createCouponDto.discountAmount
        coupon.discountType = createCouponDto.discountType
        coupon.fromDate = createCouponDto.fromDate
        coupon.active = createCouponDto.active
        // coupon.usedBy = []
        coupon.toDate = createCouponDto.toDate;
        coupon.assignedTo = createCouponDto.assignedTo
        coupon.createdBy = user._id;
        coupon.updatedBy = user._id;
        return coupon;
    }
}