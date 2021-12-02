import { MemLoginPreviewDto } from '../dtosOld';
import { MemLoginEntity } from '../entitiesOld';

export const toMemLoginPreview = (entity: MemLoginEntity): MemLoginPreviewDto => ({
  seq: entity.seq,
  connDate: entity.connDate,
  connIP: entity.connIP,
  connReferer: entity.connReferer,
});

export const toMemLoginsPreview = (entities: MemLoginEntity[]): MemLoginPreviewDto[] =>
  entities.map((e) => toMemLoginPreview(e));
