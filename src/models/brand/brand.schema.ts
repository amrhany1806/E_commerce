import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { SchemaTypes, Types } from "mongoose";
@Schema({ timestamps: true })
export class Brand {
    readonly _id: Types.ObjectId;
    @Prop({type:String, required: true, unique:true ,trim:true })
    name: string;
    @Prop({type:String, required: true })
    slug: string;
    @Prop({type:SchemaTypes.ObjectId, required: true, unique:true , trim:true , ref:"Admin"})

    createdAt: Types.ObjectId;
        @Prop({type:SchemaTypes.ObjectId, required: true, unique:true , trim:true , ref:"Admin"})

    updatedAt: Types.ObjectId;
    logo: Object;
}

export const brandSchema = SchemaFactory.createForClass(Brand)


