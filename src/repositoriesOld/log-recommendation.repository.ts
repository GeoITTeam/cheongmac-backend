import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LogRecommendationEntity } from '../entitiesOld';

@Injectable()
export default class LogRecommendationRepository {
  constructor(
    @InjectRepository(LogRecommendationEntity, 'old')
    private readonly entityRepo: Repository<LogRecommendationEntity>,
  ) {}

  public async createAsync(entity: LogRecommendationEntity): Promise<LogRecommendationEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findAllAsync(): Promise<LogRecommendationEntity[]> {
    return await this.entityRepo.find();
  }
}
