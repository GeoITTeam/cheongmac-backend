import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import BaseEntity from './base.entity';
import { CounselEntity } from './counsel.entity';

@Entity('counsels_answer')
export class CounselAnswerEntity extends BaseEntity {
  @Column({ name: 'counsel_id', type: 'int' })
  counselId: number;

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
