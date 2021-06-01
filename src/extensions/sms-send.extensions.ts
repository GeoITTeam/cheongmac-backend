import DayJS from 'dayjs';
import { SentSMSPreviewDto } from '../dtos';
import { SMSSendEntity } from '../entities';

export const toSentSMSPreview = (entity: SMSSendEntity): SentSMSPreviewDto => ({
  seq: entity.seq,
  fromName: entity.sendUserName,
  fromHP: entity.smsFrom,
  toName: entity.revUserName,
  toHP: entity.smsTo,
  msg: entity.msg,
  createdAt: DayJS.unix(entity.signdate).toDate(),
});

export const toSentSMSsPreview = (entities: SMSSendEntity[]): SentSMSPreviewDto[] =>
  entities.map((e) => toSentSMSPreview(e));
