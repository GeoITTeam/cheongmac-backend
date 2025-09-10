import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('entrances_power', { database: 'logs_dbo' })
export class VisitorEntity {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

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

  @Column({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
