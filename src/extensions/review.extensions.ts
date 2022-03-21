import { getPreviewFromHTML } from '@/utils';
import { BoardDetailDto, BoardHeroDto, BoardPreviewDto, LikeWithBoardDto } from '../dtosOld';
import { ReviewEntity, ReviewLikeEntity } from '../entities';

export const toReviewDetail = (entity: ReviewEntity): BoardDetailDto => ({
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
  detailVideoUrl: `${entity.videoDetailDomain}${entity.videoDetailFilename}`,
  detailVideoPreviewTimeS: entity.detailVideoPreviewTimeS,
  ref: entity.hits,
  likes: entity.likesCount,
  isNew: false,
  isHero: entity.isHero === 1,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toReviewPreview = (entity: ReviewEntity): BoardPreviewDto => ({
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

export const toReviewHero = (entity: ReviewEntity): BoardHeroDto => ({
  seq: entity.id,
  forumId: 'care_postscript',
  cate1: 0,
  name: '',
  subject: entity.title,
  description: entity.heroDescription,
  heroUrl: `${entity.imageHeroDomain}${entity.imageHeroFilename}`,
  detailVideoUrl: `${entity.videoDetailDomain}${entity.videoDetailFilename}`,
  detailVideoPreviewTimeS: entity.detailVideoPreviewTimeS,
  ref: entity.hits,
  likes: entity.likesCount,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toReviewsPreview = (entities: ReviewEntity[]): BoardPreviewDto[] =>
  entities.map((e) => toReviewPreview(e));

export const toReviewsHero = (entities: ReviewEntity[]): BoardHeroDto[] => entities.map((e) => toReviewHero(e));

export const toLikeWithReview = (entity: ReviewLikeEntity): LikeWithBoardDto => ({
  seq: entity.id,
  createdAt: entity.createdAt,
  board: toReviewPreview(entity.review),
});

export const toLikesWithReview = (entities: ReviewLikeEntity[]): LikeWithBoardDto[] =>
  entities.map((e) => toLikeWithReview(e));
