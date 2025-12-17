import { UserRepository } from "@models/common/helpers/user.repo";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Admin, AdminRepository, AdminSchema, Customer, CustomerRepository, CustomerSchema, Seller, SellerRepository, sellerSchema, User, userSchema } from "src/models";

@Module({
    imports: [
        MongooseModule.forFeature([{
            name: User.name, schema: userSchema,
            discriminators: [{ name: Seller.name, schema: sellerSchema }, { name: Customer.name, schema: CustomerSchema }, { name: Admin.name, schema: AdminSchema }],

        }])
    ],
    controllers: [],
    providers: [SellerRepository, AdminRepository, CustomerRepository, UserRepository],
    exports: [SellerRepository, AdminRepository, CustomerRepository, UserRepository]
})

export class UserMongoModule { }