import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Types } from "mongoose";

@Schema({ timestamps: true })
export class Category {
    readonly _id: Types.ObjectId;
    @Prop({ Types: String, required: true, unique: true, trim: true })
    name: string;
    @Prop({ Types: String, required: true, unique: true, trim: true })
    slug: string;
    @Prop({ Types: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true })
    createdBy: mongoose.Types.ObjectId;
    @Prop({ Types: Types.ObjectId, ref: "Admin", required: true })
    updatedBy: Types.ObjectId;

    logo: Object;
}

export const categorySchema = SchemaFactory.createForClass(Category)