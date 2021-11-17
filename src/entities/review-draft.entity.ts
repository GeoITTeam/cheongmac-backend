import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BaseEntity from './base.entity';

@Entity('reviews_draft')
export default class ReviewDraftEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext' })
  contents: string;

  constructor(userId: number, contents: string) {
    super();
    this.userId = userId;
    this.contents = contents;
  }

  updateContents(contents: string): void {
    this.contents = contents;
  }
}
