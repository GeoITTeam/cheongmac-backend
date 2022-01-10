import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('tel_lines')
export class TelLineEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'phone_number', type: 'varchar', length: 255, default: '' })
  phoneNumber: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'receive_online', type: 'tinyint', default: 0 })
  receiveOnline: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'receive_tel', type: 'tinyint', default: 0 })
  receiveTel: number;

  constructor(name: string, phoneNumber: string, receiveOnline = false, receiveTel = false) {
    this.name = name;
    this.phoneNumber = phoneNumber;
    this.receiveOnline = receiveOnline ? 1 : 0;
    this.receiveTel = receiveTel ? 1 : 0;
  }
}
