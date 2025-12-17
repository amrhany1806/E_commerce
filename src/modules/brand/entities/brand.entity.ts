import { Types } from "mongoose";

export class Brand {
    readonly _id: Types.ObjectId;
    name: string;
    slug: string;
    createdAt: Types.ObjectId;
    updatedAt: Types.ObjectId;
    logo: Object;
}
