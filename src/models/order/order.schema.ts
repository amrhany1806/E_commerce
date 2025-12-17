import { OrderStatus, PaymentMethod } from "@models/common/types/order.types";
import { SchemaFactory, Schema, Prop } from "@nestjs/mongoose";
import { SchemaTypes, Types } from "mongoose";

@Schema({ timestamps: true })
export class OrdeProducts {
    @Prop({ type: SchemaTypes.ObjectId, ref: "Product" })
    productId: Types.ObjectId;
    @Prop({ required: true })
    quantity: number;
    @Prop({ required: true })
    price: number;
    @Prop({ required: true })
    discount: number;
    @Prop({ required: true })
    totalPrice: number;
}
@Schema({ timestamps: true })
export class Address {
    @Prop({ required: true })
    street: string;
    @Prop({ required: true })
    city: string;
    @Prop({ required: true })
    state: string;
    @Prop({ required: true })
    country: string;
    @Prop({ required: true })
    phoneNumber: string;
}
@Schema({ timestamps: true })
export class couponDetails {
    @Prop({ type: SchemaTypes.ObjectId, ref: "Coupon", required: true })
    couponId: Types.ObjectId;
    @Prop({ required: true })
    discountAmount: number;
    @Prop({ type: String, required: true })
    code: string
}


@Schema({ timestamps: true })
export class Order {
    readonly _id: Types.ObjectId;
    @Prop({ type: SchemaTypes.ObjectId, ref: "Customer", required: true })
    userId: Types.ObjectId;
    @Prop({ type: Address, required: true })
    address: Address;
    @Prop({ type: [OrdeProducts], required: true })
    products: OrdeProducts[]
    @Prop({ type: String, enum: PaymentMethod, default: PaymentMethod.CASH })
    paymentMethod: PaymentMethod;
    @Prop({
        type: String, enum: OrderStatus, default: function () {
            if (this.paymentMethod === PaymentMethod.CASH) {
                return OrderStatus.PLACED
            }
            return OrderStatus.PENDING
        }
    })
    status: OrderStatus;
    @Prop({ type: couponDetails })
    couponDetails: couponDetails;
    @Prop({ required: true })
    totalAmount: number

}

export const orderSchema = SchemaFactory.createForClass(Order);