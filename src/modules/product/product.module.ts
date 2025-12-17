import { BrandModule } from '@modules/brand/brand.module';
import { CategoryModule } from '@modules/category/category.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserMongoModule } from '@shared/modules/user-mongo.module';
import { Product, ProductRepository, productSchema } from 'src/models';
import { ProductFactoryService } from './factory/product.factroy';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [UserMongoModule, MongooseModule.forFeature([{ name: Product.name, schema: productSchema }]),
    CategoryModule,
    BrandModule
  ],
  controllers: [ProductController],
  providers: [ProductService, ProductFactoryService, ProductRepository],
  exports: [ProductService, ProductRepository ]
})
export class ProductModule { }
