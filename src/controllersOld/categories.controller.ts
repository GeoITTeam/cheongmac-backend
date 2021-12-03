import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CategoryPreviewDto } from '../dtosOld';
import { toCategoriesPreview } from '../extensionsOld';
import { CategoryRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Categories',
  version: '1',
})
@ApiTags('Categories')
export default class CategoriesController {
  constructor(private readonly categoryRepo: CategoryRepositoryOld) {}

  @Get('')
  @ApiOperation({ summary: '모든 메뉴 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [CategoryPreviewDto] })
  async getAllBoardsAsync(): Promise<CategoryPreviewDto[]> {
    const categories = await this.categoryRepo.getAllAsync();
    return toCategoriesPreview(categories);
  }
}
