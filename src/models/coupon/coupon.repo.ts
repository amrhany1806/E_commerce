import { AbstractRepository } from "@models/abstract.repo";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Coupon } from "./coupon.schema";

@Injectable()
export class CouponRepository extends AbstractRepository<Coupon> {
    constructor(@InjectModel(Coupon.name) private readonly couponModel: Model<Coupon>) {
        super(couponModel)
    }
}