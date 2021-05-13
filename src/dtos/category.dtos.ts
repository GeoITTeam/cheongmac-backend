import { ApiProperty } from '@nestjs/swagger';
import { CategoryEntity } from '../entities';

export class CategoryPreviewDto {
  @ApiProperty({ type: Number })
  level0: number;

  @ApiProperty({ type: Number })
  level1: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  sTitle: string;
}

export const toCategoryPreview = (entity: CategoryEntity): CategoryPreviewDto => ({
  level0: entity.level0,
  level1: entity.level1,
  title: entity.title,
  sTitle: entity.sTitle,
});

export const toCategoriesPreview = (entities: CategoryEntity[]): CategoryPreviewDto[] =>
  entities.map((e) => toCategoryPreview(e));
