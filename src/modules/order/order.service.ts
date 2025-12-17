import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { CartService } from '@modules/cart/cart.service';
import { couponDetails, OrderRepository, ProductRepository } from '@models/index';
import { message } from '@models/common/constant';
import { Types } from 'mongoose';
import { Product } from '@modules/product/entities/product.entity';
@Injectable()
export class OrderService {
  constructor(private readonly cartService: CartService, private readonly productRepository: ProductRepository, private readonly orderRepository: OrderRepository) { }
  async create(createOrderDto: CreateOrderDto, user: any) {
    const cart = await this.cartService.findOne(user);
    if (cart.products.length == 0) {
      throw new NotFoundException("cart is empty")
    }
    const failProduct: { productId: Types.ObjectId, reason: string, }[] = [];
    const sucessProduct: { productId: Types.ObjectId, quantity: number, price: number, discount: number, totalPrice: number }[] = [];
    for (const product of cart.products) {

      const productExist = await this.productRepository.getOne({ _id: product.productId })
      if (!productExist) {

        failProduct.push({
          productId: product.productId,
          reason: "product not found"
        })
        continue;
      }

      if (productExist.stock < product.quantity) {
        failProduct.push({
          productId: product.productId,
          reason: "product stock not enough"
        })
        continue;
      }
      sucessProduct.push({
        productId: product.productId,
        quantity: product.quantity,
        price: productExist.price,
        discount: productExist.discountAmount,
        totalPrice: productExist.finalPrice = product.quantity
      })
    }


    if (failProduct.length > 0) {
      return failProduct;
    }

    const order = await this.orderRepository.create({
      userId: user._id,
      products: sucessProduct,
      address: createOrderDto.address,
      paymentMethod: createOrderDto.paymentMethod,
      couponDetails: createOrderDto.couponDetails,
      totalAmount: sucessProduct.reduce(
        (acc, cur) => acc + cur.totalPrice,
        0
      )
    })
    await this.cartService.ClearCart(user);
    return order;
  }

}
