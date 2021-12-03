import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateEventInput,
  DeleteEventInput,
  EventPreviewDto,
  EventsViewModel,
  UpdateEventDateInput,
  UpdateEventInput,
} from '../dtosOld';
import { ScheduleEventEntity } from '../entitiesOld';
import { toEventPreview, toEventsPreview, toViewModel } from '../extensionsOld';
import { ScheduleEventRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Schedules',
  version: '1',
})
@ApiTags('Schedules')
export default class SchedulesController {
  constructor(private readonly eventRepo: ScheduleEventRepositoryOld) {}

  @Get('events/by/day/:date')
  @ApiOperation({ summary: '특정 일의 이벤트 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventsByDayAsync(@Param('date') date: Date): Promise<EventsViewModel<EventPreviewDto>> {
    const events = await this.eventRepo.findByDayAsync(date);
    return toViewModel(events, events);
  }

  @Get('events/by/month/:date')
  @ApiOperation({ summary: '특정 월의 이벤트 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventsByMonthAsync(@Param('date') date: Date): Promise<EventsViewModel<EventPreviewDto>> {
    const events = await this.eventRepo.findByMonthAsync(date);
    return toViewModel(events, events);
  }

  @Get('events/by/month/:date/type/:type')
  @ApiOperation({ summary: '특정 월과 Type의 이벤트 데이터 불러오기' })
  @ApiParam({ name: 'type', enum: [0, 1, 2, 3] })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventsByMonthAndTypeAsync(
    @Param('date') date: Date,
    @Param('type') type: 0 | 1 | 2 | 3,
  ): Promise<EventsViewModel<EventPreviewDto>> {
    const eventsMonth = await this.eventRepo.findByMonthAsync(date);
    const events = await this.eventRepo.findByMonthAndTypeAsync(date, type);
    return toViewModel(eventsMonth, events);
  }

  @Get('contains/title')
  @ApiOperation({ summary: 'title 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiQuery({ name: 'query', type: String })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventByTitleAsync(@Query('query') query: string): Promise<EventPreviewDto[]> {
    const events = await this.eventRepo.findByTitleAsync(query);

    return toEventsPreview(events);
  }

  @Get('contains/title/month/:date')
  @ApiOperation({ summary: 'title 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiQuery({ name: 'query', type: String })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventByTitleInMonthAsync(
    @Param('date') date: Date,
    @Query('query') query: string,
  ): Promise<EventPreviewDto[]> {
    const events = await this.eventRepo.findByTitleInMonthAsync(query, date);

    return toEventsPreview(events);
  }

  @Post('event')
  @ApiOperation({ summary: '이벤트 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: EventPreviewDto, description: '새로운 이벤트가 등록되었습니다.' })
  async createEventAsync(@Body() data: CreateEventInput): Promise<EventPreviewDto> {
    if (!data) {
      throw new BadRequestException('SchedulesController.createEventAsync: 이벤트 생성 데이터를 찾을 수 없습니다.');
    }

    const newEntity = new ScheduleEventEntity(
      // @ts-ignore; NOTE: Invalid type error
      data.type,
      data.category,
      data.title,
      data.start,
      data.end,
      data.allDay,
    );
    const newEvent = await this.eventRepo.createAsync(newEntity);

    return toEventPreview(newEvent);
  }

  @Put('event')
  @ApiOperation({ summary: '이벤트 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: EventPreviewDto, description: '해당 이벤트가 수정되었습니다.' })
  async updateEventAsync(@Body() data: UpdateEventInput): Promise<EventPreviewDto> {
    if (!data) {
      throw new BadRequestException('SchedulesController.updateEventAsync: 이벤트 수정 데이터를 찾을 수 없습니다.');
    }

    const event = await this.eventRepo.findBySeqAsync(data.seq);
    if (!event) {
      throw new NotFoundException('PopupsController.updateDateAsync: 해당 이벤트를 찾을 수 없습니다.');
    }

    // @ts-ignore; NOTE: Unnecessary type error
    event.updateInfo(data.type, data.category, data.title, data.start, data.end);
    await this.eventRepo.updateAsync(event);

    return toEventPreview(event);
  }

  @Put('event/date')
  @ApiOperation({ summary: '이벤트 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: EventPreviewDto, description: '해당 이벤트의 일자가 수정되었습니다.' })
  async updateEventDateAsync(@Body() data: UpdateEventDateInput): Promise<EventPreviewDto> {
    if (!data) {
      throw new BadRequestException(
        'SchedulesController.updateEventDateAsync: 이벤트 일자 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const event = await this.eventRepo.findBySeqAsync(data.seq);
    if (!event) {
      throw new NotFoundException('PopupsController.updateEventDateAsync: 해당 이벤트를 찾을 수 없습니다.');
    }

    event.updateDate(data.start, data.end, data.category, data.allDay);
    await this.eventRepo.updateAsync(event);

    return toEventPreview(event);
  }

  @Delete('event')
  @ApiOperation({ summary: '이벤트 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 이벤트 삭제되었습니다.' })
  async deleteEventAsync(@Body() data: DeleteEventInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('SchedulesController.deleteEventAsync: 이벤트 삭제 데이터를 찾을 수 없습니다.');
    }

    const event = await this.eventRepo.findBySeqAsync(data.seq);
    if (!event) {
      throw new NotFoundException('SchedulesController.deleteEventAsync: 해당 이벤트를 찾을 수 없습니다.');
    }

    await this.eventRepo.deleteByEntityAsync(event);

    return true;
  }
}
