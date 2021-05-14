import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export type CheckDateType = '0' | '1' | '2';
export type PopupType = 'window' | 'layer' | 'sum';

@Entity('crm_popup')
export default class PopupEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly code?: string;

  @ApiProperty({ enum: ['window', 'layer', 'sum'] })
  @Column({
    type: 'enum',
    enum: ['window', 'layer', 'sum'],
    nullable: true,
  })
  readonly ptype: PopupType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly title: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', nullable: true })
  readonly contents?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attfile_link', type: 'varchar', length: 255, default: '' })
  readonly attfileLink: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly toplocation: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly leftlocation: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly widthsize: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly heightsize: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly chkscroll: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly chkdisplay: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  readonly chkdate: CheckDateType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly startdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly enddate: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly signdate: number;
}
