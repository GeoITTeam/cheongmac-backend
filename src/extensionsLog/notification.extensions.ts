import { SentAlimTalkPreviewDto, SentSMSPreviewDto } from '../dtosOld';
import { NotificationAlimtalkEntity, NotificationSMSEntity } from '../entitiesLog';

export const toAlimTalkPreview = (entity: NotificationAlimtalkEntity): SentAlimTalkPreviewDto => ({
  seq: entity.id,
  code: entity.code,
  content: entity.message,
  to: entity.to,
  createdAt: entity.createdAt,
});

export const toAlimTalksPreview = (entities: NotificationAlimtalkEntity[]): SentAlimTalkPreviewDto[] =>
  entities.map((e) => toAlimTalkPreview(e));

export const toSMSPreview = (entity: NotificationSMSEntity): SentSMSPreviewDto => ({
  seq: entity.id,
  fromName: '청맥병원',
  fromHP: entity.from,
  toName: entity.receiver,
  toHP: entity.to,
  msg: entity.message,
  createdAt: entity.createdAt,
});

export const toSMSsPreview = (entities: NotificationSMSEntity[]): SentSMSPreviewDto[] =>
  entities.map((e) => toSMSPreview(e));
