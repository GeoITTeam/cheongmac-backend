import DayJS from 'dayjs';
import { getPreviewFromHTML } from '@/utils';
import { BoardDetailDto, BoardHeroDto, BoardPreviewDto } from '../dtosOld';
import { BoardEntity } from '../entitiesOld';

export const toBoardDetail = (entity: BoardEntity): BoardDetailDto => ({
  seq: entity.seq,
  forumId: entity.forumId,
  cate1: entity.cate1,
  subject: entity.subject,
  patientName: entity.patientName,
  contents: entity.contents,
  preview: entity.preview,
  thumbnailUrl: `${entity.savedir}${entity.attfilename}`,
  thumbnailMobileUrl: `${entity.savedirThumbMobile}${entity.filenameThumbMobile}`,
  heroUrl: `${entity.savedirHero}${entity.filenameHero}`,
  heroDescription: entity.descriptionHero,
  detailUrl: `${entity.savedirDetail}${entity.filenameDetail}`,
  ref: entity.ref,
  likes: entity.likes,
  isNew: entity.chkNew === '1',
  isHero: entity.isHero === 1,
  atthacmentUrl1: `${entity.savedir1}${entity.attfilename1}`,
  atthacmentName1: entity.userfile1,
  atthacmentUrl2: `${entity.savedir2}${entity.attfilename2}`,
  atthacmentName2: entity.userfile2,
  atthacmentUrl3: `${entity.savedir3}${entity.attfilename3}`,
  atthacmentName3: entity.userfile3,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardPreview = (entity: BoardEntity): BoardPreviewDto => ({
  seq: entity.seq,
  forumId: entity.forumId,
  cate1: entity.cate1,
  name: entity.name,
  subject: entity.subject,
  previewText: getPreviewFromHTML(entity.preview),
  thumbnailUrl: `${entity.savedir}${entity.attfilename}`,
  thumbnailMobileUrl: `${entity.savedirThumbMobile}${entity.filenameThumbMobile}`,
  heroUrl: `${entity.savedirHero}${entity.filenameHero}`,
  detailUrl: `${entity.savedirDetail}${entity.filenameDetail}`,
  ref: entity.ref,
  likes: entity.likes,
  isNew: entity.chkNew === '1',
  isHero: entity.isHero === 1,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardHero = (entity: BoardEntity): BoardHeroDto => ({
  seq: entity.seq,
  forumId: entity.forumId,
  cate1: entity.cate1,
  name: entity.name,
  subject: entity.subject,
  description: entity.descriptionHero,
  heroUrl: `${entity.savedirHero}${entity.filenameHero}`,
  ref: entity.ref,
  likes: entity.likes,
  createdAt: DayJS.unix(entity.signdate).toDate(),
  updatedAt: DayJS.unix(entity.uptodate).toDate(),
});

export const toBoardsPreview = (entities: BoardEntity[]): BoardPreviewDto[] => entities.map((e) => toBoardPreview(e));

export const toBoardsHero = (entities: BoardEntity[]): BoardHeroDto[] => entities.map((e) => toBoardHero(e));
