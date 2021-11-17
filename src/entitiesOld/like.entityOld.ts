import DayJS from 'dayjs';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BoardEntity from './board.entityOld';

@Entity('crm_likes')
export default class LikeEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'member_seq', type: 'int', default: 0 })
  memberSeq: number;

  @ApiProperty({ type: Number })
  @Column({ name: 'board_seq', type: 'int', default: 0 })
  boardSeq: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 1 })
  count: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ManyToOne('crm_board', 'likeEntities')
  @JoinColumn({ name: 'board_seq' })
  board: BoardEntity;

  constructor(memberSeq: number, boardSeq: number, count = 1) {
    this.memberSeq = memberSeq;
    this.boardSeq = boardSeq;
    this.count = count;
    this.signdate = DayJS(new Date()).unix();
  }

  increaseCount(): void {
    this.count += 1;
  }
}
