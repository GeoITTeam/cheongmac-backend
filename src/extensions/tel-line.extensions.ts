import { TelLinePreviewDto } from '../dtosOld';
import { TelLineEntity } from '../entities';

export const toTelLinePreview = (entity: TelLineEntity): TelLinePreviewDto => ({
  seq: entity.id,
  name: entity.name,
  tel: entity.phoneNumber,
  receiveOnline: entity.receiveOnline === 1,
  receiveTel: false,
});

export const toTelLinesPreview = (entities: TelLineEntity[]): TelLinePreviewDto[] =>
  entities.map((e) => toTelLinePreview(e));
