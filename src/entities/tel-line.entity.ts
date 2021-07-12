import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_tel_line')
export default class TelLineEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'receive_online', type: 'tinyint', default: 0 })
  receiveOnline: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'receive_tel', type: 'tinyint', default: 0 })
  receiveTel: number;

  constructor(name: string, tel: string, receiveOnline = false, receiveTel = false) {
    this.name = name;
    this.tel = tel;
    this.receiveOnline = receiveOnline ? 1 : 0;
    this.receiveTel = receiveTel ? 1 : 0;
  }
}
