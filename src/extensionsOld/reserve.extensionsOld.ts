import DayJS from 'dayjs';
import { ReserveDetailDto, ReserveDetailWithCounselDto, ReservePreviewDto, ReserveTelPreviewDto } from '../dtosOld';
import { ReserveEntity, ReserveCounselEntity } from '../entitiesOld';
import { toReserveCounselPreview } from './reserve-counsel.extensionsOld';

export const toReserveDetail = (entity: ReserveEntity): ReserveDetailDto => ({
  seq: entity.seq,
  uid: entity.uid,
  subject: entity.subject,
  contents: entity.contents,
  userName: entity.userName,
  userTel: entity.userTel,
  hits: entity.ref,
  isPublic: entity.forumId === 'reserve_open',
  updatedAt: DayJS.unix(entity.signdate).toDate(),
  attachments: [],
});

export const toReserveDetailWithCounsel = (
  entity: ReserveEntity,
  counselEntity?: ReserveCounselEntity,
): ReserveDetailWithCounselDto => ({
  seq: entity.seq,
  uid: entity.uid,
  subject: entity.subject,
  contents: entity.contents,
  userName: entity.userName,
  userTel: entity.userTel,
  hits: entity.ref,
  isPublic: entity.forumId === 'reserve_open',
  updatedAt: DayJS.unix(entity.signdate).toDate(),
  attachments: [],
  hasCounsel: counselEntity !== undefined,
  counsel: counselEntity ? toReserveCounselPreview(counselEntity) : undefined,
});

export const toReservePreview = (entity: ReserveEntity): ReservePreviewDto => ({
  seq: entity.seq,
  uid: entity.uid,
  subject: entity.subject,
  userName: entity.userName,
  userTel: entity.userTel,
  hits: entity.ref,
  isPublic: entity.forumId === 'reserve_open',
  hasComments: entity.chk === '1',
  updatedAt: DayJS.unix(entity.signdate).toDate(),
});

export const toReserveTelPreview = (entity: ReserveEntity): ReserveTelPreviewDto => ({
  seq: entity.seq,
  // @ts-ignore; Invalid type error
  category: entity.cate !== '' ? +entity.cate.substring(0, 1) : undefined,
  // @ts-ignore; Invalid type error
  subCategory: entity.cate !== '' ? +entity.cate.substring(1, 2) : undefined,
  userName: entity.userName,
  userTel: entity.userTel,
  isFinished: entity.chk === '1',
  createdAt: DayJS.unix(entity.signdate).toDate(),
});

export const toReservesPreview = (entities: ReserveEntity[]): ReservePreviewDto[] =>
  entities.map((e) => toReservePreview(e));

export const toReservesTelPreview = (entities: ReserveEntity[]): ReserveTelPreviewDto[] =>
  entities.map((e) => toReserveTelPreview(e));
