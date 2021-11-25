import { ArtistDetailDto, ArtistPreviewDto } from '../dtos';
import { ArtistEntity } from '../entities';

export const toArtistDetail = (entity: ArtistEntity): ArtistDetailDto => ({
  id: entity.id,
  name: entity.name,
  nameEnglish: entity.nameEnglish,
  description: entity.description,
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

export const toArtistsPreview = (entities: ArtistEntity[]): ArtistPreviewDto[] =>
  entities.map((e) => toArtistPreview(e));
