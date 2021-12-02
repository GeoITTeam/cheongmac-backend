import { CategoryPreviewDto } from '../dtosOld';
import { CategoryEntity } from '../entitiesOld';

export const toCategoryPreview = (entity: CategoryEntity): CategoryPreviewDto => ({
  level0: entity.level0,
  level1: entity.level1,
  title: entity.title,
  sTitle: entity.sTitle,
});

export const toCategoriesPreview = (entities: CategoryEntity[]): CategoryPreviewDto[] =>
  entities.map((e) => toCategoryPreview(e));
