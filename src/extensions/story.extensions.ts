import { StoryTypeDto } from '../dtos';
import { BoardDetailDto, BoardPreviewDto } from '../dtosOld';
import { convertOldType, StoryEntity } from '../entities';

export const toStoryDetail = (entity: StoryEntity): BoardDetailDto => ({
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

export const toStoryPreview = (entity: StoryEntity): BoardPreviewDto => ({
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

export const toStoriesPreview = (entities: StoryEntity[]): BoardPreviewDto[] => entities.map((e) => toStoryPreview(e));

export const toStoryType = (entity?: StoryEntity): StoryTypeDto => ({
  hasNew: entity !== undefined,
  type: entity ? convertOldType(entity.type) : undefined,
});
