import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Auth, User } from '@models/common/decorators';
import { ProductFactoryService } from './factory/product.factroy';
import { message } from '@models/common/constant';
import { Public } from '@models/common/decorators/public.decorator';
import { TransformInterceptor } from '@models/common/interceptors';
import { Product } from './entities/product.entity';
import { MESSAGES } from '@nestjs/core/constants';

@Controller('product')
@UseInterceptors(new TransformInterceptor<Product>())
@Auth(["Admin", "Seller"])
export class ProductController {
  constructor(private readonly productService: ProductService, private readonly productFactoryService: ProductFactoryService) { }

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @User() user: any) {
    const product = this.productFactoryService.createProduct(createProductDto, user)
    const createdProduct = await this.productService.create(product, user)
    return {
      success: true,
      message: message.Product.created,
      data: createdProduct
    }
  }

  @Get()

  findAll() {
    return this.productService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    const product = await this.productService.findOne(id);
    return { data: product, message: message.Product.created }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }
}
