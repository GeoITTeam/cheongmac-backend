import DayJS from 'dayjs';
import { PopupDetailDto, PopupPreviewDto } from '../dtos';
import { PopupEntity } from '../entities';

export const toPopupDetail = (entity: PopupEntity): PopupDetailDto => ({
  seq: entity.seq,
  title: entity.title,
  subject: entity.contents !== '' ? entity.contents : undefined,
  imageUrl: `${entity.savedir}${entity.userfile}`,
  attfileLink: entity.attfileLink,
  isActive: entity.chkdisplay === '1',
  sildetime: entity.sildetime,
});

export const toPopupPreview = (entity: PopupEntity): PopupPreviewDto => ({
  seq: entity.seq,
  title: entity.title,
  subject: entity.contents !== '' ? entity.contents : undefined,
  imageUrl: `${entity.savedir}${entity.userfile}`,
  attfileLink: entity.attfileLink,
  isActive: entity.chkdisplay === '1',
  sildetime: entity.sildetime,
  updatedAt: DayJS.unix(entity.signdate).toDate(),
});

export const toPopupsPreview = (entities: PopupEntity[]): PopupPreviewDto[] => entities.map((e) => toPopupPreview(e));
