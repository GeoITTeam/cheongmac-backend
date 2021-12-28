import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { StoryDraftEntity } from '../entities';

@Injectable()
export default class StoryDraftRepository {
  constructor(
    @InjectRepository(StoryDraftEntity, 'default')
    private readonly entityRepo: Repository<StoryDraftEntity>,
  ) {}

  public async createAsync(entity: StoryDraftEntity): Promise<StoryDraftEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByIdAsync(id: number): Promise<StoryDraftEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByUserIdAsync(userId: number): Promise<StoryDraftEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        userId,
      },
    });
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByUserIdAsync(userId: number): Promise<void> {
    await this.entityRepo.delete({ userId });
  }

  public async deleteByEntityAsync(entity: StoryDraftEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async updateAsync(entity: StoryDraftEntity): Promise<StoryDraftEntity> {
    return await this.entityRepo.save(entity);
  }
}
