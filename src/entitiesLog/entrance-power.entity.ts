import { Column, Entity } from 'typeorm';
import BaseEntity from '../entities/base.entity';

@Entity('entrances_power', { database: 'logs_dbo' })
export class EntrancePowerEntity extends BaseEntity {
  @Column({ name: 'user_ip', type: 'varchar', length: 255 })
  userIp: string;

  @Column({ type: 'varchar', length: 255 })
  keyword: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  city: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  dong: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  latitude: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  longitude: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  provider: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  platform: string;

  constructor(
    userIp: string,
    keyword: string,
    city = '',
    dong = '',
    latitude = '',
    longitude = '',
    provider = '',
    platform = '',
    signdate?: Date,
  ) {
    super();
    this.userIp = userIp;
    this.keyword = keyword;
    this.city = city;
    this.dong = dong;
    this.latitude = latitude;
    this.longitude = longitude;
    this.provider = provider;
    this.platform = platform;

    if (signdate) {
      this.createdAt = signdate;
      this.updatedAt = signdate;
    }
  }
}
