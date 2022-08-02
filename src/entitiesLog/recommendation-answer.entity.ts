import { Column, Entity } from 'typeorm';
import BaseEntity from '../entities/base.entity';

@Entity('recommendation_answers', { database: 'logs_dbo' })
export class RecommendationAnswerEntity extends BaseEntity {
  /**
   * 나의 성별은?
   * 1: 남성
   * 2: 여성
   */
  @Column({ type: 'smallint', default: 0 })
  answer1: 1 | 2;

  /**
   * 1: 10~20대
   * 2: 30~40대
   * 3: 50~60대
   * 4: 70대 이상
   */
  @Column({ type: 'smallint', default: 0 })
  answer2: 1 | 2 | 3 | 4;

  /**
   * 1: 다리질환
   * 2: 정맥질환
   * 3: 동맥질환
   * 4: 자궁질환
   */
  @Column({ type: 'smallint', default: 0 })
  answer3: 1 | 2 | 3 | 4;

  /**
   * 선호하는 의료진의 성별은?
   * 1: 남성
   * 2: 여성
   */
  @Column({ type: 'smallint', default: 0 })
  answer4: 1 | 2;

  /**
   * 1: 명료한 진료
   * 2: 세심한 진료
   * 3: 친절한 진료
   * 4: 냉철한 진료
   */
  @Column({ type: 'smallint', default: 0 })
  answer5: 1 | 2 | 3 | 4;

  @Column({ type: 'varchar', length: 255, default: '' })
  result: 'jeon' | 'kim' | 'jang' | 'park';

  constructor(
    answer1: 1 | 2,
    answer2: 1 | 2 | 3 | 4,
    answer3: 1 | 2 | 3 | 4,
    answer4: 1 | 2,
    answer5: 1 | 2 | 3 | 4,
    result: 'jeon' | 'kim' | 'jang' | 'park',
  ) {
    super();
    this.answer1 = answer1;
    this.answer2 = answer2;
    this.answer3 = answer3;
    this.answer4 = answer4;
    this.answer5 = answer5;
    this.result = result;
  }
}
