import DayJS from 'dayjs';
import { ReserveCounselPreviewDto } from '../dtosOld';
import { ReserveCounselEntity } from '../entitiesOld';

export const toReserveCounselPreview = (entity: ReserveCounselEntity): ReserveCounselPreviewDto => ({
  seq: entity.seq,
  contents: entity.contents,
  adminName: entity.adminName,
  createdAt: DayJS.unix(entity.signdate).toDate(),
});

export const toReserveCounselsPreview = (entities: ReserveCounselEntity[]): ReserveCounselPreviewDto[] =>
  entities.map((e) => toReserveCounselPreview(e));
