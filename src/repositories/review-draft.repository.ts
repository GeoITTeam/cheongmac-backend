import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReviewDraftEntity } from '../entities';

@Injectable()
export default class ReviewDraftRepository {
  constructor(
    @InjectRepository(ReviewDraftEntity, 'default')
    private readonly entityRepo: Repository<ReviewDraftEntity>,
  ) {}

  public async createAsync(entity: ReviewDraftEntity): Promise<ReviewDraftEntity> {
    return await this.entityRepo.save(entity);
  }

  public async findByIdAsync(id: number): Promise<ReviewDraftEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        id,
      },
    });
  }

  public async findByUserIdAsync(userId: number): Promise<ReviewDraftEntity | undefined> {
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

  public async deleteByEntityAsync(entity: ReviewDraftEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async updateAsync(entity: ReviewDraftEntity): Promise<ReviewDraftEntity> {
    return await this.entityRepo.save(entity);
  }
}
