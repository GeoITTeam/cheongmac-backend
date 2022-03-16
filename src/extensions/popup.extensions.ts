import { PopupDetailDto, PopupPreviewDto } from '../dtosOld';
import { PopupEntity } from '../entities';

export const toPopupDetail = (entity: PopupEntity): PopupDetailDto => ({
  seq: entity.id,
  title: entity.title,
  subject: entity.subject,
  subSubject: entity.subSubject,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  attfileLink: entity.link,
  isActive: entity.isActive === 1,
  slidetime: entity.slidetime,
});

export const toPopupPreview = (entity: PopupEntity): PopupPreviewDto => ({
  seq: entity.id,
  title: entity.title,
  subject: entity.subject,
  subSubject: entity.subSubject,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  attfileLink: entity.link,
  isActive: entity.isActive === 1,
  slidetime: entity.slidetime,
  updatedAt: entity.updatedAt,
});

export const toPopupsPreview = (entities: PopupEntity[]): PopupPreviewDto[] => entities.map((e) => toPopupPreview(e));
