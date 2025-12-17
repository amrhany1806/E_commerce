import { Body, Controller, Param, Post, Put } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { User } from '@models/common/decorators';
import { message } from '@models/common/constant';
import { Auth } from '@models/common/decorators/auth.decorator';

@Controller('cart')
@Auth(["admin", "customer"])
export class CartController {
  constructor(private readonly cartService: CartService) { }

  @Post()
  async addToCart(@Body() createCartDto: AddToCartDto, @User() user: any) {
    const cart = await this.cartService.addToCart(createCartDto, user)
    return {
      success: true,
      message: message.Cart.updated,
      data: cart
    }

  }

@Put("/:productId")
 async removefromcart(@Param("productId") productId: string, @User() user: any) {
  await this.cartService.removeFromCart(productId, user);
  return{
    sucess:true,
    message:message.Cart.updated,
    
  }
}
}