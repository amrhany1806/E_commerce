import { Types } from "mongoose";

export class CartProduct {
    readonly productId: Types.ObjectId;
    readonly quantity: number;
}

export class Cart {
    readonly _id: Types.ObjectId;
    userId: Types.ObjectId;
    products: CartProduct[];
}