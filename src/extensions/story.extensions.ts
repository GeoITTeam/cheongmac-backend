import { BoardDetailDto, BoardHeroDto, BoardPreviewDto } from '../dtosOld';
import { convertOldType, StoryEntity } from '../entities';

export const toSBoardDetail = (entity: StoryEntity): BoardDetailDto => ({
  seq: entity.id,
  forumId: convertOldType(entity.type),
  cate1: entity.subType,
  subject: entity.title,
  patientName: entity.imageDetailCaption,
  contents: entity.contents,
  preview: '',
  thumbnailUrl: `${entity.imageThumbnailDomain}${entity.imageThumbnailFilename}`,
  thumbnailMobileUrl: `${entity.imageThumbnailDomainMobile}${entity.imageThumbnailFilenameMobile}`,
  heroUrl: '',
  heroDescription: '',
  detailUrl: `${entity.imageDetailDomain}${entity.imageDetailFilename}`,
  ref: entity.hits,
  likes: 0,
  isNew: entity.isNew === 1,
  isHero: false,
  atthacmentUrl1: '',
  atthacmentName1: '',
  atthacmentUrl2: '',
  atthacmentName2: '',
  atthacmentUrl3: '',
  atthacmentName3: '',
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toSBoardPreview = (entity: StoryEntity): BoardPreviewDto => ({
  seq: entity.id,
  forumId: convertOldType(entity.type),
  cate1: entity.subType,
  name: '',
  subject: entity.title,
  previewText: '',
  thumbnailUrl: `${entity.imageThumbnailDomain}${entity.imageThumbnailFilename}`,
  thumbnailMobileUrl: `${entity.imageThumbnailDomainMobile}${entity.imageThumbnailFilenameMobile}`,
  heroUrl: '',
  detailUrl: `${entity.imageDetailDomain}${entity.imageDetailFilename}`,
  ref: entity.hits,
  likes: 0,
  isNew: entity.isNew === 1,
  isHero: false,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toSBoardHero = (entity: StoryEntity): BoardHeroDto => ({
  seq: entity.id,
  forumId: convertOldType(entity.type),
  cate1: entity.subType,
  name: '',
  subject: entity.title,
  description: '',
  heroUrl: '',
  ref: entity.hits,
  likes: 0,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toSBoardsPreview = (entities: StoryEntity[]): BoardPreviewDto[] => entities.map((e) => toSBoardPreview(e));

export const toSBoardsHero = (entities: StoryEntity[]): BoardHeroDto[] => entities.map((e) => toSBoardHero(e));
