import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL, stringTransformer } from '@/utils';

export type CheckDateType = '0' | '1' | '2';
export type PopupType = 'window' | 'layer' | 'sum';

@Entity('crm_popup')
export default class PopupEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  code: string;

  @ApiProperty({ enum: ['window', 'layer', 'sum'] })
  @Column({
    type: 'enum',
    enum: ['window', 'layer', 'sum'],
    nullable: true,
  })
  ptype: PopupType;

  /**
   * summary: 팝업의 `내용` 이 들어가는 컬럼
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  title: string;

  /**
   * summary: 팝업의 `말머리` 가 들어가는 컬럼
   */
  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '', transformer: stringTransformer })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'attfile_link', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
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
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  chkscroll: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0', transformer: stringTransformer })
  chkdisplay: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  chkdate: CheckDateType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  startdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  enddate: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 4000 })
  sildetime: number;

  constructor(title: string, imageUrl = '', attfileLink = '', subject = '', sildetime = 4000) {
    this.title = title;
    this.contents = subject;
    this.attfileLink = attfileLink;
    this.chkdisplay = '1';
    this.signdate = DayJS(new Date()).unix();
    this.sildetime = sildetime;

    if (imageUrl && imageUrl !== '') {
      this.userfile = getFileNameFromURL(imageUrl);
      this.savedir = getDirectoryFromURL(imageUrl);
    }
  }

  updateInfo(title: string, imageUrl: string, sildetime: number, attfileLink = '', subject = ''): void {
    this.title = title;
    this.contents = subject;
    this.userfile = imageUrl && imageUrl !== '' ? getFileNameFromURL(imageUrl) : '';
    this.savedir = imageUrl && imageUrl !== '' ? getDirectoryFromURL(imageUrl) : '';
    this.attfileLink = attfileLink;
    this.sildetime = sildetime;
  }

  updateActive(isActive: boolean): void {
    this.chkdisplay = isActive ? '1' : '0';
  }
}
