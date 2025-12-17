import { Auth, Public, User } from '@models/common/decorators';
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { updateCategoryDto } from './dto/update-category.dto';
import { CategoryFactorySrevice } from './factory';

@Controller('category')
@Auth(["Admin"])
export class CategoryController {
  constructor(private readonly categoryService: CategoryService, private readonly categoryFactorySrevice: CategoryFactorySrevice) { }

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto, @User() user: any) {
    const category = this.categoryFactorySrevice.createcategory(createCategoryDto, user);
    const createdCategory = await this.categoryService.create(category);
    return {
      success: true,
      message: "category created successfully",
      data: createdCategory
    }
  }

  @Get()
  findAll(@Query() query: any) {
    return this.categoryService.findAll(query);
  }
  @Public()
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const category = await this.categoryService.findOne(id);
    return {
      success: true,
      data: category,
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateCategoryDto: updateCategoryDto, @User() user: any) {

    const category = await this.categoryFactorySrevice.Updatecategory(updateCategoryDto, id, user);

    const updatedCategory = await this.categoryService.update(id, category);

    return {
      sucess: true,
      message: "category updated successfully",
      data: updatedCategory
    }

  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoryService.remove(+id);
  }
}
