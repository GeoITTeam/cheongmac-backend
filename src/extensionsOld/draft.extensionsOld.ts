import DayJS from 'dayjs';
import { DraftDetailDto } from '../dtosOld';
import { BoardDraftEntity } from '../entitiesOld';

export const toDraftDetail = (entity: BoardDraftEntity): DraftDetailDto => ({
  seq: entity.seq,
  contents: entity.contents,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});
