import DayJS from 'dayjs';
import { ReservePreviewDto } from '../dtos';
import { ReserveEntity } from '../entities';

export const toReservePreview = (entity: ReserveEntity): ReservePreviewDto => ({
  seq: entity.seq,
  uid: entity.uid,
  subject: entity.subject,
  userName: entity.userName,
  userTel: entity.userTel,
  isPublic: entity.forumId === 'reserve_open',
  hasComments: entity.chk === '1',
  updatedAt: DayJS.unix(entity.signdate).toDate(),
});

export const toReservesPreview = (entities: ReserveEntity[]): ReservePreviewDto[] =>
  entities.map((e) => toReservePreview(e));
