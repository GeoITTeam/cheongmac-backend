import DayJS from 'dayjs';
import { BoardTempDetailDto, BoardTempPreviewDto } from '../dtosOld';
import { BoardTempEntity } from '../entitiesOld';

export const toBoardTempDetail = (entity: BoardTempEntity): BoardTempDetailDto => ({
  seq: entity.seq,
  subject: entity.subject,
  contents: entity.contents,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardTempPreview = (entity: BoardTempEntity): BoardTempPreviewDto => ({
  seq: entity.seq,
  subject: entity.subject,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardsTempPreview = (entities: BoardTempEntity[]): BoardTempPreviewDto[] =>
  entities.map((e) => toBoardTempPreview(e));
