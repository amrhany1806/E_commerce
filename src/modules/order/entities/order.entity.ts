import { Types } from "mongoose";
import { OrderStatus, PaymentMethod } from "@models/common/types/order.types";

export class OrdeProducts {
    productId: Types.ObjectId;
    quantity: number;
    price: number;
    discount: number;
    totalPrice: number;
}
export class Address {
    street: string;
    city: string;
    state: string;
    country: string;
    phoneNumber: string;
}
export class couponDetails {
    couponId: Types.ObjectId;
    discountAmount: number;
    code: string;
}


export class Order {
    readonly _id: Types.ObjectId;
    userId: Types.ObjectId;
    address: Address;
    products: OrdeProducts[]
    paymentMethod: PaymentMethod;

    status: OrderStatus;
    coupon: couponDetails;
    totalAmount: number

}
