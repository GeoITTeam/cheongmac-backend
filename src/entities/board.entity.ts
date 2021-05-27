import DayJS from 'dayjs';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL } from '@/utils';

@Entity('crm_board')
export default class BoardEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  fid?: number;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  chknotice?: string;

  /**
   * contribution: 연구/학회
   * news: 청맥뉴스
   * media: 착한청맥
   * notice: 공지사항
   * care_postscript: 치료후기
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'forum_id', type: 'varchar', length: 255, default: '' })
  forumId: string;

  /**
   * contribution; 1: 연구 / 2: 학회
   * news; 1: 방송 / 2: 기사
   * media; 1: 봉사 / 2: 기부
   * notice; 1: 공지 / 2: 소식
   * care_postscript: 항상 0
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  cate1: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  cate2?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  cate3?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  name: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  homepage?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  tel?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  hp?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_height', type: 'decimal', precision: 10, scale: 2, nullable: true })
  userHeight?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_weight', type: 'decimal', precision: 10, scale: 2, nullable: true })
  userWeight?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'subject_color', type: 'varchar', length: 255, nullable: true })
  subjectColor?: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '' })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  attfilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  savedir1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  userfile1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  attfilename1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  savedir2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  userfile2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  attfilename2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  savedir3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  userfile3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  attfilename3: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  passwd?: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  uptodate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  ref: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  down: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  down1: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  down2: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  down3: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  thread?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  chksecert?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  chkreplymail?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  chkdisplay?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  vote?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'user_code', type: 'varchar', length: 255, nullable: true })
  userCode?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_per', type: 'int', nullable: true })
  userPer?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_ip', type: 'varchar', length: 255, default: '' })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'prev_user_code', type: 'varchar', length: 255, nullable: true })
  prevUserCode: string;

  constructor(
    forumId: string,
    cate1: number,
    name: string,
    subject: string,
    contents: string,
    atthacmentUrl1?: string,
    atthacmentName1?: string,
    atthacmentUrl2?: string,
    atthacmentName2?: string,
    atthacmentUrl3?: string,
    atthacmentName3?: string,
  ) {
    this.forumId = forumId;
    this.cate1 = cate1;
    this.name = name;
    this.subject = subject;
    this.contents = contents;
    this.signdate = DayJS(new Date()).unix();
    this.uptodate = DayJS(new Date()).unix();

    if (atthacmentUrl1 && atthacmentName1) {
      this.savedir1 = getDirectoryFromURL(atthacmentUrl1);
      this.attfilename1 = getFileNameFromURL(atthacmentUrl1);
      this.userfile1 = atthacmentName1;
    }
    if (atthacmentUrl2 && atthacmentName2) {
      this.savedir2 = getDirectoryFromURL(atthacmentUrl2);
      this.attfilename2 = getFileNameFromURL(atthacmentUrl2);
      this.userfile2 = atthacmentName2;
    }
    if (atthacmentUrl3 && atthacmentName3) {
      this.savedir3 = getDirectoryFromURL(atthacmentUrl3);
      this.attfilename3 = getFileNameFromURL(atthacmentUrl3);
      this.userfile3 = atthacmentName3;
    }
  }

  updateContents(forumId: string, cate1: number, subject: string, contents: string): void {
    this.forumId = forumId;
    this.cate1 = cate1;
    this.subject = subject;
    this.contents = contents;
    this.uptodate = DayJS(new Date()).unix();
  }

  updateAttachment1(savedir1: string, userfile1: string, attfilename1: string): void {
    this.savedir1 = savedir1;
    this.userfile1 = userfile1;
    this.attfilename1 = attfilename1;
    this.uptodate = DayJS(new Date()).unix();
  }

  updateAttachment2(savedir2: string, userfile2: string, attfilename2: string): void {
    this.savedir2 = savedir2;
    this.userfile2 = userfile2;
    this.attfilename2 = attfilename2;
    this.uptodate = DayJS(new Date()).unix();
  }

  updateAttachment3(savedir3: string, userfile3: string, attfilename3: string): void {
    this.savedir3 = savedir3;
    this.userfile3 = userfile3;
    this.attfilename3 = attfilename3;
    this.uptodate = DayJS(new Date()).unix();
  }
}
