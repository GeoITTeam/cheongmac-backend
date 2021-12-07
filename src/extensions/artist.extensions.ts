import { ArtistDetailDto, ArtistPreviewDto, ArtistWithWorksDto, AWorkPreviewDto } from '../dtos';
import { ArtistEntity, ArtistWorkEntity } from '../entities';

export const toArtistDetail = (entity: ArtistEntity): ArtistDetailDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
  descriptionPreview: entity.descriptionPreview,
  info: entity.info,
  about: entity.about,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
});

export const toArtistPreview = (entity: ArtistEntity): ArtistPreviewDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
  info: entity.info,
  about: entity.about,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
});

// TODO: Optimize this
export const toAWorkPreview = (entity: ArtistWorkEntity): AWorkPreviewDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  info: entity.info,
  location: entity.location,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});
export const toAWorksPreview = (entities: ArtistWorkEntity[]): AWorkPreviewDto[] =>
  entities.map((e) => toAWorkPreview(e));

export const toArtistWithWorks = (entity: ArtistEntity): ArtistWithWorksDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
  descriptionPreview: entity.descriptionPreview,
  info: entity.info,
  about: entity.about,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  works: toAWorksPreview(entity.works),
});

export const toArtistsPreview = (entities: ArtistEntity[]): ArtistPreviewDto[] =>
  entities.map((e) => toArtistPreview(e));

export const toArtistsWithWorks = (entities: ArtistEntity[]): ArtistWithWorksDto[] =>
  entities.map((e) => toArtistWithWorks(e));
