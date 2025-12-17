import { PaymentMethod } from "@models/common/types/order.types";
import { IsEnum, IsMongoId, IsNumber, IsObject, IsOptional, IsString } from "class-validator";
import { Types } from "mongoose";

class AddressDto {
    @IsString()
    street: string;
    @IsString()
    city: string;
    @IsString()
    state: string;
    @IsString()
    country: string;
    @IsString()
    phoneNumber: string;
}

class couponDetailsDto {
    @IsMongoId()
    couponId: Types.ObjectId;
    @IsNumber()
    discountAmount: number;
    @IsString()
    code: string;
}
export class CreateOrderDto {

    @IsObject()
    address: AddressDto;
    @IsString()
    @IsEnum(PaymentMethod)
    @IsOptional()
    paymentMethod: PaymentMethod;
    @IsObject()
    @IsOptional()
    couponDetails: couponDetailsDto;
    // products?: {
    //     productId: string;
    //     quantity: number;

    // }[]

}
