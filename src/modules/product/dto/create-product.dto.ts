import { IsValidDiscount } from "@models/common/decorators";
import { DiscountType } from "@models/common/types";
import { Virtual } from "@nestjs/mongoose";
import { IsString, IsNotEmpty, MinLength, IsMongoId, IsNumber, IsOptional, IsEnum, IsArray } from "class-validator";
import { Types } from "mongoose";
import { number, string } from "zod";

export class CreateProductDto {




    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    name: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    description: string;
    @IsMongoId()
    @IsNotEmpty()
    categoryId: Types.ObjectId;
    @IsMongoId()
    @IsNotEmpty()
    brandId: Types.ObjectId;

    @IsNumber()
    @IsNotEmpty()
    price: number;

    @IsValidDiscount()
    discountAmount: number;

    @IsString()
    @IsEnum(DiscountType)
    @IsOptional()
    DiscountType: DiscountType;

    @IsNumber()
    @IsOptional()
    stock: number;

    @IsArray()
    @IsString({each:true})
    colors: string[];
    @IsArray()
    @IsString({each:true})
    sizes: string[];
}


