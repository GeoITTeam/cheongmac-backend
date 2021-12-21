import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LogEntrancePowerEntity } from '../entitiesOld';

@Injectable()
export default class LogEntrancePowerRepository {
  constructor(
    @InjectRepository(LogEntrancePowerEntity, 'old')
    private readonly entityRepo: Repository<LogEntrancePowerEntity>,
  ) {}

  public async createAsync(entity: LogEntrancePowerEntity): Promise<LogEntrancePowerEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findAllAsync(): Promise<LogEntrancePowerEntity[]> {
    return await this.entityRepo.find();
  }
}
