import { TelLinePreviewDto } from '../dtosOld';
import { TelLineEntity } from '../entitiesOld';

export const toTelLinePreview = (entity: TelLineEntity): TelLinePreviewDto => ({
  seq: entity.seq,
  name: entity.name,
  tel: entity.tel,
  receiveOnline: entity.receiveOnline === 1,
  receiveTel: entity.receiveTel === 1,
});

export const toTelLinesPreview = (entities: TelLineEntity[]): TelLinePreviewDto[] =>
  entities.map((e) => toTelLinePreview(e));
