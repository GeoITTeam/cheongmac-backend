import DayJS from 'dayjs';
import { PopupPreviewDto } from '../dtos';
import { PopupEntity } from '../entities';

export const toPopupPreview = (entity: PopupEntity): PopupPreviewDto => ({
  seq: entity.seq,
  title: entity.title,
  userfile: entity.userfile,
  savedir: entity.savedir,
  attfileLink: entity.attfileLink,
  isActive: entity.chkdisplay === '1',
  updatedAt: DayJS.unix(entity.signdate).toDate(),
});

export const toPopupsPreview = (entities: PopupEntity[]): PopupPreviewDto[] => entities.map((e) => toPopupPreview(e));
