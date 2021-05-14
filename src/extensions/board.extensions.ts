import DayJS from 'dayjs';
import { BoardPreviewDto } from '../dtos';
import { BoardEntity } from '../entities';

export const toBoardPreview = (entity: BoardEntity): BoardPreviewDto => ({
  seq: entity.seq,
  forumId: entity.forumId,
  name: entity.name,
  subject: entity.subject,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardsPreview = (entities: BoardEntity[]): BoardPreviewDto[] => entities.map((e) => toBoardPreview(e));
