import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BaseEntity from './base.entity';
import { CounselEntity } from './counsel.entity';

@Entity('counsels_answer')
export class CounselAnswerEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'counsel_id', type: 'int' })
  counselId: number;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext' })
  contents: string;

  @ManyToOne('counsels', 'answers')
  @JoinColumn({ name: 'counsel_id' })
  counsel: CounselEntity;

  constructor(counselId: number, contents: string) {
    super();
    this.counselId = counselId;
    this.contents = contents;
  }

  setContents(contents: string): void {
    this.contents = contents;
  }
}
