import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BaseEntity from './base.entity';
import ReviewEntity from './review.entity';

@Entity('reviews_likes')
export default class ReviewLikeEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'review_id', type: 'int' })
  reviewId: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne('reviews', 'likes')
  @JoinColumn({ name: 'review_id' })
  review: ReviewEntity;

  constructor(reviewId: number, userId: number) {
    super();
    this.reviewId = reviewId;
    this.userId = userId;
  }
}
