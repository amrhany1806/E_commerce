import { DiscountType } from "@models/common/types";
import { Types } from "mongoose";
import { IsNotEmpty, IsString, Length, IsEnum, IsDate, MinDate, IsBoolean, IsArray, IsMongoId } from "class-validator";
import { IsValidDate, IsValidDiscount } from "@models/common/decorators";
import { Transform } from "class-transformer";

export class CreateCouponDto {

    @IsString()
    @IsNotEmpty()
    @Length(5, 5)
    code: string;

    @IsValidDiscount()
    discountAmount: number;

    @IsString()
    @IsEnum(DiscountType)
    discountType: DiscountType;

    @Transform(({ value }) => { return new Date(value) })
    @IsDate()
    @MinDate(new Date(Date.now() - 24 * 60 * 60 * 1000))
    fromDate: Date;

    @Transform(({ value }) => { return new Date(value) })
    @IsDate()
    @IsValidDate()
    toDate: Date;

    @IsBoolean()
    active: boolean;

    // @IsArray()
    // @IsMongoId({ each: true })
    // usedBy: Types.ObjectId[];

    @IsArray()
    @IsMongoId({ each: true })
    assignedTo: Types.ObjectId[]

}
