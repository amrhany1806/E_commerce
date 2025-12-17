import { DiscountType } from "@models/common/types";
import { Virtual } from "@nestjs/mongoose";
import { IsString, IsNotEmpty, MinLength, IsMongoId, IsNumber, IsOptional, IsEnum, IsArray } from "class-validator";
import { Types } from "mongoose";
import { number, string } from "zod";

export class Product {


    readonly _id: Types.ObjectId;

    name: string;
    slug: string;
    description: string;

    categoryId: Types.ObjectId;
    brandId: Types.ObjectId;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;


    price: number;
    discountAmount: number;
    DiscountType: DiscountType;


    finalPrice: number;
    stock: number;
    sold: number;
    colors: string[];
    sizes: string[];

}
