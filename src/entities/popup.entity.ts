import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';

export type CheckDateType = '0' | '1' | '2';
export type PopupType = 'window' | 'layer' | 'sum';

@Entity('crm_popup')
export default class PopupEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  code?: string;

  @ApiProperty({ enum: ['window', 'layer', 'sum'] })
  @Column({
    type: 'enum',
    enum: ['window', 'layer', 'sum'],
    nullable: true,
  })
  ptype: PopupType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  title: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', nullable: true })
  contents?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attfile_link', type: 'varchar', length: 255, default: '' })
  attfileLink: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  toplocation: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  leftlocation: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  widthsize: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  heightsize: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  chkscroll: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  chkdisplay: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  chkdate: CheckDateType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  startdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  enddate: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  constructor(title: string, imageUrl: string, attfileLink = '') {
    this.title = title;
    this.userfile = imageUrl && imageUrl !== '' ? getFileNameFromURL(imageUrl) : '';
    this.savedir = imageUrl && imageUrl !== '' ? getDirectoryFromURL(imageUrl) : '';
    this.attfileLink = attfileLink;
    this.chkdisplay = '1';
    this.signdate = DayJS(new Date()).unix();
  }

  updateInfo(title: string, imageUrl: string, attfileLink = ''): void {
    this.title = title;
    this.userfile = imageUrl && imageUrl !== '' ? getFileNameFromURL(imageUrl) : '';
    this.savedir = imageUrl && imageUrl !== '' ? getDirectoryFromURL(imageUrl) : '';
    this.attfileLink = attfileLink;
  }

  updateActive(isActive: boolean): void {
    this.chkdisplay = isActive ? '1' : '0';
  }
}
