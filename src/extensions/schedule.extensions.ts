import { EventPreviewDto, EventsViewModel } from '../dtos';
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

export const toViewModel = (
  eventsMonth: ScheduleEventEntity[],
  events: ScheduleEventEntity[],
): EventsViewModel<EventPreviewDto> => {
  // MARK: API 호출 시 항상 Total Count 를 계산해야 함
  // Caching 등 최적화 작업 필요
  const totalCount = eventsMonth.length;
  const totalMemoCount = eventsMonth.filter((event) => event.type === 0).length;
  const totalForeignCount = eventsMonth.filter((event) => event.type === 1).length;
  const totalSurgerCount = eventsMonth.filter((event) => event.type === 2).length;
  const totalBreakMemoCount = eventsMonth.filter((event) => event.type === 3).length;

  return new EventsViewModel(
    totalCount,
    totalMemoCount,
    totalForeignCount,
    totalSurgerCount,
    totalBreakMemoCount,
    toEventsPreview(events),
  );
};
