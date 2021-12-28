import { DraftDetailDto } from '../dtosOld';
import { StoryDraftEntity } from '../entities';

export const toStoryDraftDetail = (entity: StoryDraftEntity): DraftDetailDto => ({
  seq: entity.id,
  contents: entity.contents,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});
