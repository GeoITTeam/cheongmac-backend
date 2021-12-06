import { ReserveCounselPreviewDto } from '../dtosOld';
import { CounselAnswerEntity } from '../entities';

export const toCounselAnswerDetail = (entity: CounselAnswerEntity): ReserveCounselPreviewDto => ({
  seq: entity.id,
  contents: entity.contents,
  adminName: '청맥병원',
  createdAt: entity.createdAt,
});

export const toCounselAnswerPreview = (entity: CounselAnswerEntity): ReserveCounselPreviewDto => ({
  seq: entity.id,
  contents: entity.contents,
  adminName: '청맥병원',
  createdAt: entity.createdAt,
});

export const toCounselAnswersPreview = (entities: CounselAnswerEntity[]): ReserveCounselPreviewDto[] =>
  entities.map((e) => toCounselAnswerPreview(e));
