import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCategoryDto } from "../dto/create-category.dto";
import { Category } from "../entities/category.entity";
import slugify from "slugify";
import { updateCategoryDto } from "../dto/update-category.dto";
import { CategoryRepository } from "@models/category/category.repo";

@Injectable()
export class CategoryFactorySrevice {
    constructor(private readonly categoryRepository: CategoryRepository) {

    }
    createcategory(createCategoryDto: CreateCategoryDto, user: any) {
        const category = new Category();
        category.name = createCategoryDto.name;
        category.slug = slugify(createCategoryDto.name, { replacement: '-', lower: true, trim: true })

        category.createdBy = user._id;
        category.updatedBy = user._id;
        category.logo = createCategoryDto.logo

        return category;
    }
    async Updatecategory(updateCategoryDto: updateCategoryDto, id: string, user: any) {
        const oldcategory = await this.categoryRepository.getOne({ _id: id })
        if (!oldcategory) {
            throw new NotFoundException("Category Not Found")
        }
        const category = new Category();
        const newName = updateCategoryDto.name || oldcategory.name;
        category.name = newName;
        category.slug = slugify(newName, { replacement: '-', lower: true, trim: true })

        category.logo = updateCategoryDto.logo || oldcategory.logo;
        category.updatedBy = user._id;

        return category;
    }

}