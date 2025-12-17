import { DiscountType } from "@models/common/types";
import {  Types } from "mongoose";
import { Schema, SchemaFactory } from "@nestjs/mongoose";
import { Prop } from "@nestjs/mongoose";

@Schema({ timestamps: true })
export class UserCoupon {
    @Prop({ type: Types.ObjectId, ref: "User" })
    customerId: Types.ObjectId;
    @Prop({ type: Number })
    count: number;
}
@Schema({ timestamps: true })


export class Coupon {
    readonly _id: Types.ObjectId;

    @Prop({ type: String, required: true })
    code: string;
    @Prop({ type: Number, required: true })
    discountAmount: number;
    @Prop({ type: String, enum: DiscountType, required: true })
    discountType: DiscountType;
    @Prop({ type: Date, required: true })
    fromDate: Date;
    @Prop({ type: Types.ObjectId, required: true, ref: "User" })
    createdBy: Types.ObjectId;
    @Prop({ type: Types.ObjectId, required: true, ref: "User" })
    updatedBy: Types.ObjectId;
    @Prop({ type: Boolean, required: true })
    active: boolean;
    @Prop({ type: [UserCoupon], default: [] })
    usedBy: UserCoupon[];
    @Prop({ type: Date, required: true })
    toDate: Date;

    @Prop({ type: [UserCoupon], default: [] })
    assignedTo: UserCoupon[]

}

export const couponSchema = SchemaFactory.createForClass(Coupon)
