import { Product } from "@models/product/product.schema";
import { CreateProductDto } from "../dto/create-product.dto";
import { slugify } from "node_modules/zod/v4/core/util";

export class ProductFactoryService {
    createProduct(createProductDto: CreateProductDto, user: any) {
        const product = new Product();
        product.name = createProductDto.name;
        product.slug = slugify(createProductDto.name);
        product.description = createProductDto.description;
        product.categoryId = createProductDto.categoryId;
        product.brandId = createProductDto.brandId;
        product.createdBy = user.id;
        product.updatedBy = user.id;
        product.price = createProductDto.price;
        product.discountAmount = createProductDto.discountAmount;
        product.DiscountType = createProductDto.DiscountType;
        product.stock = createProductDto.stock;
        product.sold = 0;
        product.colors = createProductDto.colors;
        product.sizes = createProductDto.sizes;
        return product;
    }
}