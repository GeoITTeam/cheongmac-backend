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
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateEventInput, DeleteEventInput, EventPreviewDto, UpdateEventInput } from '../dtos';
import { ScheduleEventEntity } from '../entities';
import { toEventPreview, toEventsPreview } from '../extensions';
import { ScheduleEventRepository } from '../repositories';

@Controller('Schedules')
@ApiTags('Schedules')
export default class SchedulesController {
  constructor(private readonly eventRepo: ScheduleEventRepository) {}

  @Get('by/day/:date')
  @ApiOperation({ summary: '특정 월의 이벤트 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventsByDayAsync(@Param('date') date: Date): Promise<EventPreviewDto[]> {
    const events = await this.eventRepo.findByDayAsync(date);
    return toEventsPreview(events);
  }

  @Get('by/month/:date')
  @ApiOperation({ summary: '특정 월의 이벤트 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK })
  async getEventsByMonthAsync(@Param('date') date: Date): Promise<EventPreviewDto[]> {
    const events = await this.eventRepo.findByMonthAsync(date);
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
      data.description,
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
      throw new BadRequestException('SchedulesController.updateEventAsync: 팝업 수정 데이터를 찾을 수 없습니다.');
    }

    const event = await this.eventRepo.findBySeqAsync(data.seq);
    if (!event) {
      throw new NotFoundException('PopupsController.updatePopupAsync: 해당 팝업을 찾을 수 없습니다.');
    }

    // @ts-ignore; NOTE: Unnecessary type error
    event.updateInfo(data.type, data.category, data.title, data.start, data.end, data.description);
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
