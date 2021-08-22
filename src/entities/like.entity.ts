import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_likes')
export default class LikeEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'user_seq', type: 'int', default: 0 })
  userSeq: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'board_seq', type: 'int', default: 0 })
  boardSeq: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(userSeq: number, boardSeq: number) {
    this.userSeq = userSeq;
    this.boardSeq = boardSeq;
    this.signdate = DayJS(new Date()).unix();
  }
}
