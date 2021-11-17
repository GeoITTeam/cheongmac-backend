import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('logs_recommendation')
export default class LogRecommendationEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  /**
   * 1: 남성
   * 2: 여성
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  answer1: number;

  /**
   * 1: 10~20대
   * 2: 30~40대
   * 3: 50~60대
   * 4: 70대 이상
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  answer2: number;

  /**
   * 1: 다리질환
   * 2: 정맥질환
   * 3: 동맥질환
   * 4: 자궁질환
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  answer3: number;

  /**
   * 1: 남성
   * 2: 여성
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  answer4: number;

  /**
   * 1: 명료한 진료
   * 2: 세심한 진료
   * 3: 친절한 진료
   * 4: 냉철한 진료
   */
  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  answer5: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(answer1: number, answer2: number, answer3: number, answer4: number, answer5: number) {
    this.answer1 = answer1;
    this.answer2 = answer2;
    this.answer3 = answer3;
    this.answer4 = answer4;
    this.answer5 = answer5;
    this.signdate = DayJS(new Date()).unix();
  }
}
