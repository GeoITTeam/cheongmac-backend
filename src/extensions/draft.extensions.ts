import { DraftDetailDto } from '../dtosOld';
import { ReviewDraftEntity, StoryDraftEntity } from '../entities';

export const toReviewDraftDetail = (entity: ReviewDraftEntity): DraftDetailDto => ({
  seq: entity.id,
  contents: entity.contents,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toStoryDraftDetail = (entity: StoryDraftEntity): DraftDetailDto => ({
  seq: entity.id,
  contents: entity.contents,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});
