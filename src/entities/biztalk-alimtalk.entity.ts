import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

const getValidNameByCode = (code: '01' | '02' | '004' | '005' | '07' | '08' | '09'): string => {
  if (code === '02') {
    return '예약안내';
  }
  if (code === '004') {
    return '부경맘';
  }
  if (code === '005') {
    return '부경맘 확인';
  }
  if (code === '07') {
    return '부경맘 관계 확인';
  }
  if (code === '08') {
    return '부경맘 관계';
  }
  if (code === '09') {
    return '부산맘 카페 회원';
  }

  return '예약';
};

@Entity('adm_biztok_alimtalk')
export default class BizTalkAlimTalkEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  code: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  type: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  content: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  highlight: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  btnAttach: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  btnSupple: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'text', default: '', transformer: stringTransformer })
  etc: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  to: string;

  constructor(
    code: '01' | '02' | '004' | '005' | '07' | '08' | '09',
    content: string,
    btnAttach: 'AL' | 'WL',
    to: string,
    btnSupple = '',
  ) {
    this.code = code;
    this.name = getValidNameByCode(code);
    this.type = '기본형';
    this.content = content;
    this.highlight = '선택안함';
    this.btnAttach = btnAttach;
    this.btnSupple = btnSupple;
    this.signdate = DayJS(new Date()).unix();
    this.to = to;
  }
}
