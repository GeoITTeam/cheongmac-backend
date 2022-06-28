import {
  ArtistDetailDto,
  ArtistPreviewDto,
  ArtistWithWorksDto,
  ArtistWithMainDto,
  ArtistWorkPreviewDto,
} from '../dtos';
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
  imageUrlMobile: `${entity.imageDomain}${entity.imageFilename.substring(
    0,
    entity.imageFilename.lastIndexOf('.'),
  )}_m.${entity.imageFilename.split('.').pop()}`,
});

const toArtistWorkPreview = (entity: ArtistWorkEntity): ArtistWorkPreviewDto => ({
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
  isMain: entity.isMain === 1,
});

const toArtistWorksPreview = (entities: ArtistWorkEntity[]): ArtistWorkPreviewDto[] =>
  entities.map((e) => toArtistWorkPreview(e));

export const toArtistWithMain = (entity: ArtistEntity): ArtistWithMainDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
  descriptionPreview: entity.descriptionPreview,
  info: entity.info,
  about: entity.about,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  work: toArtistWorkPreview(entity.works.find((w) => w.isMain)),
});

export const toArtistWorksMain = (entities: ArtistEntity[]): ArtistWithMainDto[] =>
  entities.map((e) => toArtistWithMain(e));

export const toArtistWithWorks = (entity: ArtistEntity): ArtistWithWorksDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
  descriptionPreview: entity.descriptionPreview,
  info: entity.info,
  about: entity.about,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  works: toArtistWorksPreview(entity.works),
});

export const toArtistsPreview = (entities: ArtistEntity[]): ArtistPreviewDto[] =>
  entities.map((e) => toArtistPreview(e));

export const toArtistsWithWorks = (entities: ArtistEntity[]): ArtistWithWorksDto[] =>
  entities.map((e) => toArtistWithWorks(e));
