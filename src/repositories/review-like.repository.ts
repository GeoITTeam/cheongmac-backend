import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReviewLikeEntity } from '../entities';

@Injectable()
export default class ReviewLikeRepository {
  constructor(
    @InjectRepository(ReviewLikeEntity, 'default')
    private readonly entityRepo: Repository<ReviewLikeEntity>,
  ) {}

  public async createAsync(entity: ReviewLikeEntity): Promise<ReviewLikeEntity> {
    return await this.entityRepo.save(entity);
  }

  public async deleteByIdAsync(id: number): Promise<void> {
    await this.entityRepo.delete({ id });
  }

  public async deleteByEntityAsync(entity: ReviewLikeEntity): Promise<void> {
    await this.entityRepo.delete(entity);
  }

  public async deleteByReviewIdAsync(reviewId: number): Promise<void> {
    await this.entityRepo.delete({ reviewId });
  }

  public async deleteByUserIdAsync(userId: number): Promise<void> {
    await this.entityRepo.delete({ userId });
  }

  public async findByReviewAndUserIdAsync(reviewId: number, userId: number): Promise<ReviewLikeEntity | undefined> {
    return await this.entityRepo.findOne({
      where: {
        reviewId,
        userId,
      },
    });
  }

  public async findByReviewIdAsync(reviewId: number): Promise<[ReviewLikeEntity[], number]> {
    return await this.entityRepo.findAndCount({
      where: {
        reviewId,
      },
    });
  }

  public async findByUserIdAsync(userId: number, includeReview = false): Promise<[ReviewLikeEntity[], number]> {
    if (includeReview) {
      return await this.entityRepo.findAndCount({
        where: {
          userId,
        },
        relations: ['review'],
      });
    }

    return await this.entityRepo.findAndCount({
      where: {
        userId,
      },
    });
  }

  public async updateAsync(entity: ReviewLikeEntity): Promise<ReviewLikeEntity> {
    return await this.entityRepo.save(entity);
  }

  public async updateByReviewAndUserIdAsync(isIncrease: boolean, reviewId: number, userId: number): Promise<void> {
    const existing = await this.findByReviewAndUserIdAsync(reviewId, userId);
    if (!existing) {
      const newLike = new ReviewLikeEntity(reviewId, userId);
      await this.createAsync(newLike);

      return;
    }
    if (existing && isIncrease) {
      existing.increaseCount();
      await this.updateAsync(existing);
    } else {
      await this.deleteByEntityAsync(existing);
    }
  }
}
