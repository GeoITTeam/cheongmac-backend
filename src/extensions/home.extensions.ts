import { HomeQuestionEntity } from '@/entities';
import { HomeQuestionDto } from '@/dtos/home.dtos';

export const toHomeQuestion = (entity: HomeQuestionEntity): HomeQuestionDto => ({
  id: entity.id,
  order: entity.order,
  link: entity.link,
  iconUrl: entity.iconUrl,
  titleKO: entity.titleKO,
  titleEN: entity.titleEN,
  titleJP: entity.titleJP,
  createdAt: entity.createdAt,
  updatedAt: entity.updatedAt,
});

export const toHomeQuestions = (entities: HomeQuestionEntity[]): HomeQuestionDto[] =>
  entities.map((e) => toHomeQuestion(e));
