import { DiscountType } from "@models/common/types";
import { Prop, Schema, SchemaFactory, Virtual } from "@nestjs/mongoose";
import { get } from "http";
import { Types, SchemaTypes } from "mongoose";



@Schema({ timestamps: true, toJSON: { virtuals: true } })

export class Product {
    readonly _id: Types.ObjectId;

    @Prop({ type: String, required: true, trim: true })
    name: string;
    @Prop({ type: String, required: true, trim: true })
    slug: string;
    @Prop({ type: String, required: true, trim: true })
    description: string;

    @Prop({ type: SchemaTypes.ObjectId, required: true, trim: true, ref: "Category" })
    categoryId: Types.ObjectId;
    @Prop({ type: SchemaTypes.ObjectId, required: true, trim: true, ref: "Brand" })
    brandId: Types.ObjectId;
    @Prop({ type: SchemaTypes.ObjectId, required: true, trim: true, ref: "User" })
    createdBy: Types.ObjectId;
    @Prop({ type: SchemaTypes.ObjectId, required: true, trim: true, ref: "User" })
    updatedBy: Types.ObjectId;


    @Prop({ type: Number, required: true, min: 1 })
    price: number;
    @Prop({ type: Number, default: 0, min: 1 })
    discountAmount: number;
    @Prop({ type: String, enum: DiscountType, default: DiscountType.fixed_amount })
    DiscountType: DiscountType;
    @Virtual(({
        get: function () {
            if (this.discountType === DiscountType.fixed_amount) return this.price - (this.discountAmount)
            else return this.price - this.price * (this.discountAmount / 100)
        }
    }))
    finalPrice: number;
    @Prop({ type: Number, required: true })
    stock: number;
    @Prop({ type: Number, required: true, min: 0 })
    sold: number;
    @Prop({ type: [String], required: true })
    colors: string[];
    @Prop({ type: [String], required: true })
    sizes: string[];



}

export const productSchema = SchemaFactory.createForClass(Product)

