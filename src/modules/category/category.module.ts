import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { CategoryRepository } from '@models/category/category.repo';
import { MongooseModule } from '@nestjs/mongoose';
import { Category, categorySchema } from '@models/index';
import { CategoryFactorySrevice } from './factory';
import { JwtService } from '@nestjs/jwt';
import { UserMongoModule } from '@shared/modules/user-mongo.module';

@Module({
  imports: [
    UserMongoModule,
    MongooseModule.forFeature([
      { name: Category.name, schema: categorySchema }
    ])
  ],
  controllers: [CategoryController],
  providers: [CategoryService, CategoryRepository, CategoryFactorySrevice, JwtService],
  exports: [CategoryService, CategoryRepository, CategoryFactorySrevice]
})
export class CategoryModule { }
