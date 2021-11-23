import { WorkDetailDto, WorkPreviewDto } from '../dtos';
import { ArtistWorkEntity } from '../entities';
import { toArtistDetail } from './artist.extensions';

export const toWorkDetail = (entity: ArtistWorkEntity): WorkDetailDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  info: entity.info,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});

export const toWorkPreview = (entity: ArtistWorkEntity): WorkPreviewDto => ({
  id: entity.id,
  name: entity.name,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});

export const toWorksPreview = (entities: ArtistWorkEntity[]): WorkPreviewDto[] => entities.map((e) => toWorkPreview(e));
