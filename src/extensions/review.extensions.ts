import { getPreviewFromHTML } from '@/utils';
import { BoardDetailDto, BoardHeroDto, BoardPreviewDto } from '../dtosOld';
import { ReviewEntity } from '../entities';

export const toRBoardDetail = (entity: ReviewEntity): BoardDetailDto => ({
  seq: entity.id,
  forumId: 'care_postscript',
  cate1: 0,
  subject: entity.title,
  patientName: entity.patientInfo,
  contents: entity.contents,
  preview: entity.preview,
  thumbnailUrl: `${entity.imageThumbnailDomain}${entity.imageThumbnailFilename}`,
  thumbnailMobileUrl: `${entity.imageThumbnailDomainMobile}${entity.imageThumbnailFilenameMobile}`,
  heroUrl: `${entity.imageHeroDomain}${entity.imageHeroFilename}`,
  heroDescription: entity.heroDescription,
  detailUrl: `${entity.imageDetailDomain}${entity.imageDetailFilename}`,
  ref: entity.hits,
  likes: entity.likesCount,
  isNew: false,
  isHero: entity.isHero === 1,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toRBoardPreview = (entity: ReviewEntity): BoardPreviewDto => ({
  seq: entity.id,
  forumId: 'care_postscript',
  cate1: 0,
  name: '',
  subject: entity.title,
  previewText: getPreviewFromHTML(entity.preview),
  thumbnailUrl: `${entity.imageThumbnailDomain}${entity.imageThumbnailFilename}`,
  thumbnailMobileUrl: `${entity.imageThumbnailDomainMobile}${entity.imageThumbnailFilenameMobile}`,
  heroUrl: `${entity.imageHeroDomain}${entity.imageHeroFilename}`,
  detailUrl: `${entity.imageDetailDomain}${entity.imageDetailFilename}`,
  ref: entity.hits,
  likes: entity.likesCount,
  isNew: false,
  isHero: entity.isHero === 1,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toRBoardHero = (entity: ReviewEntity): BoardHeroDto => ({
  seq: entity.id,
  forumId: 'care_postscript',
  cate1: 0,
  name: '',
  subject: entity.title,
  description: entity.heroDescription,
  heroUrl: `${entity.imageHeroDomain}${entity.imageHeroFilename}`,
  ref: entity.hits,
  likes: 0,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toRBoardsPreview = (entities: ReviewEntity[]): BoardPreviewDto[] =>
  entities.map((e) => toRBoardPreview(e));

export const toRBoardsHero = (entities: ReviewEntity[]): BoardHeroDto[] => entities.map((e) => toRBoardHero(e));
