import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_board_temp')
export default class BoardTempEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'member_seq', type: 'int', default: 0 })
  memberSeq: number;

  /**
   * 0: 청맥이야기
   * 1: 치료후기
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'tinyint', default: 0 })
  type: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  subject: string;

  @ApiProperty({ type: String, default: '' })
  @Column({ type: 'longtext', default: '', transformer: stringTransformer })
  contents: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  uptodate: number;

  constructor(memberSeq: number, type: 0 | 1, subject: string, contents: string) {
    this.memberSeq = memberSeq;
    this.type = type;
    this.subject = subject;
    this.contents = contents;
    this.signdate = DayJS(new Date()).unix();
    this.uptodate = DayJS(new Date()).unix();
  }

  updateInfo(subject: string, contents: string): void {
    this.subject = subject;
    this.contents = contents;
    this.uptodate = DayJS(new Date()).unix();
  }
}
