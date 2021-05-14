import { MemLoginPreviewDto } from '../dtos';
import { MemLoginEntity } from '../entities';

export const toMemLoginPreview = (entity: MemLoginEntity): MemLoginPreviewDto => ({
  seq: entity.seq,
  connDate: entity.connDate,
  connIP: entity.connIP,
  connReferer: entity.connReferer,
});

export const toMemLoginsPreview = (entities: MemLoginEntity[]): MemLoginPreviewDto[] =>
  entities.map((e) => toMemLoginPreview(e));
