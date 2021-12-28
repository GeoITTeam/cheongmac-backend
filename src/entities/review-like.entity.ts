import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import BaseEntity from './base.entity';
import { ReviewEntity } from './review.entity';

@Entity('reviews_likes')
export class ReviewLikeEntity extends BaseEntity {
  @Column({ name: 'review_id', type: 'int' })
  reviewId: number;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ type: 'int', default: 1 })
  count: number;

  @ManyToOne('reviews', 'likes')
  @JoinColumn({ name: 'review_id' })
  review: ReviewEntity;

  constructor(reviewId: number, userId: number, count?: number, signdate?: Date) {
    super();
    this.reviewId = reviewId;
    this.userId = userId;

    if (count) {
      this.count = count;
    }
    if (signdate) {
      this.createdAt = signdate;
      this.updatedAt = signdate;
    }
  }

  increaseCount(): void {
    this.count += 1;
  }

  decreaseCount(): void {
    this.count -= 1;
  }
}
