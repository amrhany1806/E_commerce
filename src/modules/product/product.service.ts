import { BrandRepository } from '@models/brand/brand.repo';
import { ProductRepository } from '@models/index';
import { CategoryService } from '@modules/category/category.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { message } from '@models/common/constant';
import { BrandService } from '@modules/brand/brand.service';
import { Types } from 'mongoose';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository, private readonly categoryService: CategoryService, private readonly BrandService: BrandService) { }
  async create(product: Product, user: any) {

    await this.categoryService.findOne(product.categoryId as unknown as string)


    await this.BrandService.findOne(product.brandId)

    const productExist = await this.productRepository.getOne({ slug: product.slug, $or: [{ createdBy: user._id }, { updatedBy: user._id }] })
    if (productExist) {
      return await this.update(productExist._id, product, user)
    }

    return await this.productRepository.create(product)


  }

  findAll() {
    return `This action returns all product`;
  }

  async findOne(id: string | Types.ObjectId) {
    const product = await this.productRepository.getOne({ _id: id })
    if (!product) {
      throw new NotFoundException(message.Product.notFound)
    }
    return product
  }

  async update(id: string | Types.ObjectId, product: Product, user: any) {

    // const productExist = await this.productRepository.getOne({ _id: id })

    // if (!productExist) {
    //   throw new NotFoundException(message.Product.notFound)
    // }

    const productExist = await this.findOne(id);
    product.stock += productExist.stock;
    // const colors = new Set<string>(productExist.colors);
    // for (const color of product.colors) {
    //   colors.add(color)
    // }

    const colors = await this.addToSet(product.colors, productExist.colors)
    product.colors = Array.from(colors);

    // const sizes = new Set<string>(productExist.sizes);
    // for (const size of product.sizes) {
    //   sizes.add(size)
    // }

    const sizes = await this.addToSet(product.sizes, productExist.sizes)

    product.sizes = Array.from(sizes)



    return await this.productRepository.updateOne({ _id: id }, product, { new: true })

  }

  remove(id: string) {
    return `This action removes a #${id} product`;
  }

  addToSet(newDate: string[], oldDate: string[]) {
    const items = new Set<string>(oldDate);
    for (const item of newDate) {
      items.add(item)
    }
    return items;
  }
}
