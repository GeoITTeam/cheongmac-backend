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
});

const toArtistWorkPreview = (entity: ArtistWorkEntity): ArtistWorkPreviewDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  info: entity.info,
  location: entity.location,
  imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
  artist: entity.artist ? toArtistDetail(entity.artist) : undefined,
});

const toArtistWorksPreview = (entities: ArtistWorkEntity[]): ArtistWorkPreviewDto[] =>
  entities.map((e) => toArtistWorkPreview(e));

export const toArtistWithMain = (entity: ArtistEntity): ArtistWithMainDto => {
  let main = entity.works.find((w) => w.isMain);
  // NOTE: 이순구 작가님일 때, main 이미지의 가로/세로 비율 문제로 비율이 다른 새로운 이미지로 교체함 @JaeWangL
  if (entity.id === 1) {
    main = {
      ...main,
      imageFilename: 'works_1_3_2.png',
    };
  }

  return {
    id: entity.id,
    name: entity.name,
    nameEnglish: entity.nameEnglish,
    description: entity.description,
    descriptionPreview: entity.descriptionPreview,
    info: entity.info,
    about: entity.about,
    imageUrl: `${entity.imageDomain}${entity.imageFilename}`,
    work: toArtistWorkPreview(main),
  };
};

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
