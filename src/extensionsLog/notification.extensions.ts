import { SentSMSPreviewDto } from '../dtosOld';
import { NotificationSMSEntity } from '../entitiesLog';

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
