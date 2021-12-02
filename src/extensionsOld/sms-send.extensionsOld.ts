import DayJS from 'dayjs';
import { SentAlimTalkPreviewDto, SentSMSPreviewDto } from '../dtosOld';
import { BizTalkAlimTalkEntity, SMSSendEntity } from '../entitiesOld';

export const toSentAlimTalkPreview = (entity: BizTalkAlimTalkEntity): SentAlimTalkPreviewDto => ({
  seq: entity.seq,
  // @ts-ignore; Invalid type error
  code: entity.code,
  content: entity.content,
  to: entity.to,
  createdAt: DayJS.unix(entity.signdate).toDate(),
});

export const toSentAlimTalksPreview = (entities: BizTalkAlimTalkEntity[]): SentAlimTalkPreviewDto[] =>
  entities.map((e) => toSentAlimTalkPreview(e));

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
