import DayJS from 'dayjs';
import { Between, Like, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ScheduleEventEntity } from '../entitiesOld';

@Injectable()
export default class ScheduleEventRepository {
  constructor(
    @InjectRepository(ScheduleEventEntity, 'old')
    private readonly entityRepo: Repository<ScheduleEventEntity>,
  ) {}

  public async createAsync(entity: ScheduleEventEntity): Promise<ScheduleEventEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteBySeqAsync(seq: number): Promise<void> {
    await this.entityRepo.delete({ seq });
  }

  public async deleteByEntityAsync(entity: ScheduleEventEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findBySeqAsync(seq: number): Promise<ScheduleEventEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        seq,
      },
    });
  }

  public async findByDayAsync(date: Date): Promise<ScheduleEventEntity[]> {
    return await this.entityRepo.find({
      where: {
        start: Between(
          DayJS(date).startOf('days').format('YYYY-MM-DD HH:mm'),
          DayJS(date).endOf('days').format('YYYY-MM-DD HH:mm'),
        ),
      },
    });
  }

  public async findByMonthAsync(date: Date): Promise<ScheduleEventEntity[]> {
    return await this.entityRepo.find({
      where: {
        start: Between(
          DayJS(date).startOf('months').format('YYYY-MM-DD HH:mm'),
          DayJS(date).endOf('months').format('YYYY-MM-DD HH:mm'),
        ),
      },
    });
  }

  public async findByMonthAndTypeAsync(date: Date, type: 0 | 1 | 2 | 3): Promise<ScheduleEventEntity[]> {
    return await this.entityRepo.find({
      where: {
        type,
        start: Between(
          DayJS(date).startOf('months').format('YYYY-MM-DD HH:mm'),
          DayJS(date).endOf('months').format('YYYY-MM-DD HH:mm'),
        ),
      },
    });
  }

  public async findByTitleAsync(query: string): Promise<ScheduleEventEntity[]> {
    return await this.entityRepo.find({
      where: {
        title: Like(`%${query}%`),
      },
    });
  }

  public async findByTitleInMonthAsync(query: string, date: Date): Promise<ScheduleEventEntity[]> {
    return await this.entityRepo.find({
      where: {
        title: Like(`%${query}%`),
        start: Between(
          DayJS(date).startOf('months').format('YYYY-MM-DD HH:mm'),
          DayJS(date).endOf('months').format('YYYY-MM-DD HH:mm'),
        ),
      },
    });
  }

  public async updateAsync(entity: ScheduleEventEntity): Promise<ScheduleEventEntity> {
    return await this.entityRepo.save(entity);
  }
}
