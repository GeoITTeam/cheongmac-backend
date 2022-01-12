import { AlertCounselPreviewDto } from '../dtos';
import { CounselAlertEntity } from '../entities';

export const toAlertCounselPreview = (entity: CounselAlertEntity): AlertCounselPreviewDto => ({
  id: entity.id,
  type: entity.type,
  userName: entity.userName,
  userPhoneNumber: entity.userPhoneNumber,
  counselId: entity.counselId,
  isChecked: entity.isChecked === 1,
  createdAt: entity.createdAt,
});

export const toAlertsCounselPreview = (entities: CounselAlertEntity[]): AlertCounselPreviewDto[] =>
  entities.map((e) => toAlertCounselPreview(e));
