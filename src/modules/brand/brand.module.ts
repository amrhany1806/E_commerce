import { Brand, brandSchema } from '@models/brand/brand.schema';
import { BrandRepository } from '@models/index';
import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { UserMongoModule } from '@shared/modules/user-mongo.module';
import { BrandController } from './brand.controller';
import { BrandService } from './brand.service';
import { BrandFactoryService } from './factory/brand.factory';

@Module({

  imports: [
    UserMongoModule,
    MongooseModule.forFeature([{ name: Brand.name, schema: brandSchema }])],
  controllers: [BrandController],
  providers: [BrandService, BrandFactoryService, BrandRepository],
  exports: [BrandService, BrandFactoryService, BrandRepository],
})
export class BrandModule { }
