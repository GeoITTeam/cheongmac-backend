import { WorkDetailDto, WorkPreviewDto } from '../dtos';
import { ArtistEntity, ArtistWorkEntity } from '../entities';
import { toArtistDetail } from './artist.extensions';

export const toWorkDetail = (entity: ArtistWorkEntity): WorkDetailDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  info: entity.info,
  location: entity.location,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  isComingSoon: entity.isComingSoon === 1,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});

export const toWorkPreview = (entity: ArtistWorkEntity): WorkPreviewDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  info: entity.info,
  location: entity.location,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  imageUrlMobile: `${entity.imageDomain}${entity.imageFilename.substring(
    0,
    entity.imageFilename.lastIndexOf('.'),
  )}_m.${entity.imageFilename.split('.').pop()}`,
  isComingSoon: entity.isComingSoon === 1,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});

export const toWorkPreviewWithArtist = (entityWo: ArtistWorkEntity, entityAr: ArtistEntity): WorkPreviewDto => ({
  id: entityWo.id,
  name: entityWo.name,
  description: entityWo.description,
  info: entityWo.info,
  location: entityWo.location,
  imageUrl: `${entityWo.imageDomain}${entityWo.imageFilename}`,
  imageUrlMobile: `${entityWo.imageDomain}${entityWo.imageFilename.substring(
    0,
    entityWo.imageFilename.lastIndexOf('.'),
  )}_m.${entityWo.imageFilename.split('.').pop()}`,
  isComingSoon: entityWo.isComingSoon === 1,
  artist: toArtistDetail(entityAr),
});

export const toWorksPreview = (entities: ArtistWorkEntity[]): WorkPreviewDto[] => entities.map((e) => toWorkPreview(e));

export const toWorksPreviewWithArtist = (
  entitiesWo: ArtistWorkEntity[],
  entitiesAr: ArtistEntity[],
): WorkPreviewDto[] => entitiesWo.map((e, index) => toWorkPreviewWithArtist(e, entitiesAr[index]));
