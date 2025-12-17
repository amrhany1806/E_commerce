import { Injectable } from "@nestjs/common";
import { AbstractRepository } from "../abstract.repo";
import { Order } from "./order.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class OrderRepository extends AbstractRepository<Order> {
    constructor(@InjectModel(Order.name) private readonly OrderModel: Model<Order>) {
        super(OrderModel)
    }
}