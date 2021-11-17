import DayJS from 'dayjs';
import { LikeWithBoardDto } from '../dtos';
import { LikeEntity } from '../entitiesOld';
import { toBoardPreview } from './board.extensions';

export const toLikeWithBoard = (entity: LikeEntity): LikeWithBoardDto => ({
  seq: entity.seq,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  board: toBoardPreview(entity.board),
});

export const toLikesWithBoard = (entities: LikeEntity[]): LikeWithBoardDto[] => entities.map((e) => toLikeWithBoard(e));
