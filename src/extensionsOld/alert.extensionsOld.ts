import DayJS from 'dayjs';
import { AlertPreviewDto } from '../dtosOld';
import { AlertEntity } from '../entitiesOld';

export const toAlertPreview = (entity: AlertEntity): AlertPreviewDto => ({
  seq: entity.seq,
  // @ts-ignore; Invalid type error
  type: entity.type,
  userName: entity.userName,
  link: entity.link,
  isChecked: entity.isChecked === 1,
  createdAt: DayJS.unix(entity.signdate).toDate(),
});

export const toAlertsPreview = (entities: AlertEntity[]): AlertPreviewDto[] => entities.map((e) => toAlertPreview(e));
