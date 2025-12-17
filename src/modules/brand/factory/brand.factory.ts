import { Injectable } from "@nestjs/common";
import { CreateBrandDto } from "../dto/create-brand.dto";
import { Brand } from "../entities/brand.entity";
import { slugify } from "node_modules/zod/v4/core/util";

@Injectable()
export class BrandFactoryService {
     createBrand(createBrandDto:CreateBrandDto, user:any){
        const brand = new Brand();
        brand.name = createBrandDto.name;
        brand.slug = slugify(createBrandDto.name);
        brand.logo = createBrandDto.logo;
        brand.createdAt = user.id;
        brand.updatedAt = user.id;
        return brand;
     }
}