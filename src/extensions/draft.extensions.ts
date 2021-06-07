import DayJS from 'dayjs';
import { DraftDetailDto } from '../dtos';
import { BoardDraftEntity } from '../entities';

export const toDraftDetail = (entity: BoardDraftEntity): DraftDetailDto => ({
  seq: entity.seq,
  contents: entity.contents,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});
