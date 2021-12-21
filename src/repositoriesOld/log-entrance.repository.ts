import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LogEntranceEntity } from '../entitiesOld';

@Injectable()
export default class LogEntranceRepository {
  constructor(
    @InjectRepository(LogEntranceEntity, 'old')
    private readonly entityRepo: Repository<LogEntranceEntity>,
  ) {}

  public async createAsync(entity: LogEntranceEntity): Promise<LogEntranceEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findAllAsync(): Promise<LogEntranceEntity[]> {
    return await this.entityRepo.find();
  }
}
