import { Model } from "mongoose";
import { AbstractRepository } from "../abstract.repo";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Admin } from "./admin.schema";

@Injectable()
export class AdminRepository extends AbstractRepository<Admin> {
    constructor(@InjectModel(Admin.name) AdminModel: Model<Admin>) {
        super(AdminModel);
    }
}