import { OrderRepository } from '@models/order/order.repo';
import { Order, orderSchema } from '@models/order/order.schema';
import { CartModule } from '@modules/cart/cart.module';
import { ProductModule } from '@modules/product/product.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { UserRepository } from '@models/common/helpers/user.repo';
import { UserMongoModule } from '@shared/modules/user-mongo.module';

@Module({
  imports: [CartModule, ProductModule, UserMongoModule, MongooseModule.forFeature([{ name: Order.name, schema: orderSchema }])],
  controllers: [OrderController],
  providers: [OrderService, OrderRepository],
})
export class OrderModule { }
