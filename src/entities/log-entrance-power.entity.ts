import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('logs_entrance_power')
export default class LogEntrancePowerEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'keyword', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  keyword: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_ip', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  city: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  dong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  latitude: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  longitude: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  provider: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'connection_type', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  connectionType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  platform: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(
    userIp: string,
    keyword = '',
    city = '',
    dong = '',
    latitude = '',
    longitude = '',
    provider = '',
    connectionType = '',
    platform = '',
  ) {
    this.userIp = userIp;
    this.keyword = keyword;
    this.city = city;
    this.dong = dong;
    this.latitude = latitude;
    this.longitude = longitude;
    this.provider = provider;
    this.connectionType = connectionType;
    this.platform = platform;
    this.signdate = DayJS(new Date()).unix();
  }
}
