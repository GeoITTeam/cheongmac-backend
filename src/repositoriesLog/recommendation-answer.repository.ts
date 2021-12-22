import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RecommendationAnswerEntity } from '../entitiesLog';

@Injectable()
export default class RecommendationAnswerRepository {
  constructor(
    @InjectRepository(RecommendationAnswerEntity, 'default')
    private readonly entityRepo: Repository<RecommendationAnswerEntity>,
  ) {}

  public async createAsync(entity: RecommendationAnswerEntity): Promise<RecommendationAnswerEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: RecommendationAnswerEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async findAllAsync(): Promise<RecommendationAnswerEntity[]> {
    return await this.entityRepo.find();
  }

  public async updateAsync(entity: RecommendationAnswerEntity): Promise<RecommendationAnswerEntity> {
    return await this.entityRepo.save(entity);
  }
}
