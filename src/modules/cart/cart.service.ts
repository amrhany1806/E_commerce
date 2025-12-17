import { Injectable, NotFoundException } from '@nestjs/common';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { ProductService } from '@modules/product/product.service';
import { CartRepository } from '@models/cart/cart.repo';
import { message } from '@models/common/constant';
import { Types } from 'mongoose';

@Injectable()
export class CartService {
  constructor(private readonly productService: ProductService, private readonly cartRepository: CartRepository) { }

  async createCart(user: any, addtocart: AddToCartDto) {
    const cart = await this.cartRepository.create({
      userId: user._id,
      products: [
        {
          productId: addtocart.productId,
          quantity: addtocart.quantity
        }
      ]
    })
    return cart;
  }

  async addToCart(addtocart: AddToCartDto, user: any) {
    const product = this.productService.findOne(addtocart.productId as unknown as string);
    const cart = await this.cartRepository.getOne({ userId: user._id })
    if (!cart) {
      return await this.createCart(user, addtocart)
    }

    const index = cart.products.findIndex(
      (products) => products.productId?.toString() === addtocart.productId.toString()
    )

    if (index == -1) {
      cart.products.push({
        productId: addtocart.productId,
        quantity: addtocart.quantity
      })
    } else {
      if (addtocart.quantity == 0) {
        return await this.removeFromCart(addtocart.productId, user)
      }
      cart.products[index].quantity = addtocart.quantity
    }
    await cart.save()
    return cart


  }


  async removeFromCart(productId: string | Types.ObjectId, user: any) {
    const product = await this.cartRepository.updateOne({ userId: user._id, "products.productId": productId as unknown as string }, { $pull: { products: { productId } } })

    if (!product) throw new NotFoundException(message.Product.notFound)
    return true
  }


  async ClearCart(user: any) {
    return await this.cartRepository.updateOne({ userId: user._id }, { products: [] })
  }

  async findOne(user: any) {
    const cart = await this.cartRepository.getOne({ userId: user._id })
    if (!cart) {
      throw new NotFoundException(message.Cart.notFound)
    }
    return cart

  }
}
