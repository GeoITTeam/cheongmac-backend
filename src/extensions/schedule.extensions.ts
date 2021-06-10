import { EventPreviewDto } from '../dtos';
import { ScheduleEventEntity } from '../entities';

export const toEventPreview = (entity: ScheduleEventEntity): EventPreviewDto => ({
  seq: entity.seq,
  type: entity.type,
  category: entity.category,
  title: entity.title,
  description: entity.description !== '' ? entity.description : undefined,
  start: entity.start,
  end: entity.end,
  allDay: entity.isAllDay === 1 ? true : undefined,
});

export const toEventsPreview = (entities: ScheduleEventEntity[]): EventPreviewDto[] =>
  entities.map((e) => toEventPreview(e));
