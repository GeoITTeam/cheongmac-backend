import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BaseEntity from './base.entity';

@Entity('counsels_answer')
export default class CounselAnswerEntity extends BaseEntity {
  @ApiProperty({ type: Number })
  @Column({ name: 'counsel_id', type: 'int' })
  counselId: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_name', type: 'varchar', length: 255 })
  userName: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext' })
  contents: string;

  constructor(counselId: number, userName: string, contents: string) {
    super();
    this.counselId = counselId;
    this.userName = userName;
    this.contents = contents;
  }

  setContents(contents: string): void {
    this.contents = contents;
  }
}
