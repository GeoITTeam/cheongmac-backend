import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('logs_entrance')
export default class LogEntranceEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'keyword', type: 'varchar', length: 255, transformer: stringTransformer })
  keyword: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_ip', type: 'varchar', length: 255, transformer: stringTransformer })
  userIp: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(keyword: string, userIp: string) {
    this.keyword = keyword;
    this.userIp = userIp;
    this.signdate = DayJS(new Date()).unix();
  }
}
