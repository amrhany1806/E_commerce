import { AbstractRepository } from "@models/abstract.repo";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Cart } from "./cart.schema";

@Injectable()
export class CartRepository extends AbstractRepository<Cart> {
    constructor(@InjectModel(Cart.name) private readonly cartModel: Model<Cart>) {
        super(cartModel)
    }
}