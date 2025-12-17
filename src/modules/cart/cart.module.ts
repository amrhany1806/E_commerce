import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { ProductModule } from '@modules/product/product.module';
import { CartRepository } from '@models/cart/cart.repo';
import { MongooseModule } from '@nestjs/mongoose';
import { Cart, cartschema, } from '@models/cart/cart.schema';
import { UserMongoModule } from '@shared/modules/user-mongo.module';
@Module({
  imports: [ProductModule, UserMongoModule, MongooseModule.forFeature([{ name: Cart.name, schema: cartschema }])],
  controllers: [CartController],
  providers: [CartService, CartRepository],
    exports:[CartService]

})
export class CartModule { }
