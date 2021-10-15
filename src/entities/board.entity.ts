import DayJS from 'dayjs';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { getDirectoryFromURL, getFileNameFromURL, stringTransformer } from '@/utils';

@Entity('crm_board')
export default class BoardEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  fid: number;

  @ApiProperty({ type: String, maxLength: 3, default: '' })
  @Column({ type: 'char', length: 3, default: '', transformer: stringTransformer })
  chknotice: string;

  /**
   * contribution: 착한 청맥
   * news: 연구/학회
   * media: 청맥뉴스
   * notice: 공지사항
   * care_postscript: 치료후기
   */
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({
    name: 'forum_id',
    type: 'varchar',
    length: 255,
    default: '',
    transformer: stringTransformer,
  })
  forumId: string;

  /**
   * contribution; 1: 봉사 / 2: 기부
   * news; 1: 학히 / 2: 연구
   * media; 1: 기사 / 2: 방송
   * notice; 1: 공지 / 2: 소식
   * care_postscript: 항상 0
   */
  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  cate1: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  cate2: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  cate3: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  name: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  email: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  homepage: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  hp: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'user_height', type: 'decimal', precision: 10, scale: 2, default: 0 })
  userHeight: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ name: 'user_weight', type: 'decimal', precision: 10, scale: 2, default: 0 })
  userWeight: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'subject_color', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  subjectColor: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  patientName: string;

  @ApiProperty({ type: String, default: '' })
  @Column({ type: 'longtext', default: '', transformer: stringTransformer })
  contents: string;

  @ApiProperty({ type: String, default: '' })
  @Column({ type: 'longtext', default: '', transformer: stringTransformer })
  preview: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedir: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userfile: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  attfilename: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedir1: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userfile1: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  attfilename1: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedir2: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userfile2: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  attfilename2: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedir3: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userfile3: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  attfilename3: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  passwd: string;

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

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  thread: string;

  /**
   * 0: None
   * 1: New
   */
  @ApiProperty({ type: String, maxLength: 3, default: '' })
  @Column({ name: 'chknew', type: 'char', length: 3, default: '', transformer: stringTransformer })
  chkNew: string;

  @ApiProperty({ type: String, maxLength: 3, default: '' })
  @Column({ type: 'char', length: 3, default: '', transformer: stringTransformer })
  chkreplymail: string;

  @ApiProperty({ type: String, maxLength: 3, default: '' })
  @Column({ type: 'char', length: 3, default: '', transformer: stringTransformer })
  chkdisplay: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  vote: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'user_code', type: 'varchar', length: 255, transformer: stringTransformer })
  userCode: string;

  @ApiProperty({ type: Number, default: '' })
  @Column({ name: 'user_per', type: 'int', transformer: stringTransformer })
  userPer: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'user_ip', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'prev_user_code', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  prevUserCode: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'savedir_thumb_mobile', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedirThumbMobile: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'filename_thumb_mobile', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  filenameThumbMobile: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'description_hero', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  descriptionHero: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'savedir_hero', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedirHero: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'filename_hero', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  filenameHero: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'savedir_detail', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  savedirDetail: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ name: 'filename_detail', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  filenameDetail: string;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  likes: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  isHero: number;

  @ApiProperty({ type: Number, default: 0 })
  @Column({ type: 'int', default: 0 })
  isDeleted: number;

  @OneToMany('crm_likes', 'board')
  likeEntities: any[];

  constructor(
    forumId: string,
    cate1: number,
    name: string,
    subject: string,
    contents: string,
    imageUrl: string,
    thumbnailMobileUrl?: string,
    heroDescription?: string,
    heroImageUrl?: string,
    detailImageUrl?: string,
    preview?: string,
    isHero?: boolean,
    patientName?: string,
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
    this.chkNew = '1';
    this.signdate = DayJS(new Date()).unix();
    this.uptodate = DayJS(new Date()).unix();

    if (preview && preview !== '') {
      this.preview = preview;
    }
    if (imageUrl && imageUrl !== '') {
      this.savedir = getDirectoryFromURL(imageUrl);
      this.attfilename = getFileNameFromURL(imageUrl);
      this.userfile = getFileNameFromURL(imageUrl);
    }
    if (thumbnailMobileUrl && thumbnailMobileUrl !== '') {
      this.savedirThumbMobile = getDirectoryFromURL(thumbnailMobileUrl);
      this.filenameThumbMobile = getFileNameFromURL(thumbnailMobileUrl);
    }
    if (heroDescription && heroDescription !== '') {
      this.descriptionHero = heroDescription;
    }
    if (heroImageUrl && heroImageUrl !== '') {
      this.savedirHero = getDirectoryFromURL(heroImageUrl);
      this.filenameHero = getFileNameFromURL(heroImageUrl);
    }
    if (detailImageUrl && detailImageUrl !== '') {
      this.savedirDetail = getDirectoryFromURL(detailImageUrl);
      this.filenameDetail = getFileNameFromURL(detailImageUrl);
    }
    if (isHero !== undefined) {
      this.isHero = isHero ? 1 : 0;
    }
    if (patientName && patientName !== '') {
      this.patientName = patientName;
    }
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

  updateContents(
    forumId: string,
    cate1: number,
    subject: string,
    contents: string,
    preview?: string,
    imageUrl?: string,
    thumbnailMobileUrl?: string,
    heroDescription?: string,
    heroImageUrl?: string,
    detailImageUrl?: string,
    isNew?: boolean,
    isHero?: boolean,
    patientName?: string,
  ): void {
    this.forumId = forumId;
    this.cate1 = cate1;
    this.subject = subject;
    this.contents = contents;
    this.uptodate = DayJS(new Date()).unix();

    if (preview && preview !== '') {
      this.preview = preview;
    }
    if (imageUrl && imageUrl !== '') {
      this.savedir = getDirectoryFromURL(imageUrl);
      this.attfilename = getFileNameFromURL(imageUrl);
      this.userfile = getFileNameFromURL(imageUrl);
    }
    if (thumbnailMobileUrl && thumbnailMobileUrl !== '') {
      this.savedirThumbMobile = getDirectoryFromURL(thumbnailMobileUrl);
      this.filenameThumbMobile = getFileNameFromURL(thumbnailMobileUrl);
    }
    if (heroDescription && heroDescription !== '') {
      this.descriptionHero = heroDescription;
    }
    if (heroImageUrl && heroImageUrl !== '') {
      this.savedirHero = getDirectoryFromURL(heroImageUrl);
      this.filenameHero = getFileNameFromURL(heroImageUrl);
    }
    if (detailImageUrl && detailImageUrl !== '') {
      this.savedirDetail = getDirectoryFromURL(detailImageUrl);
      this.filenameDetail = getFileNameFromURL(detailImageUrl);
    }
    if (isNew !== undefined) {
      this.chkNew = isNew ? '1' : '0';
    }
    if (isHero !== undefined) {
      this.isHero = isHero ? 1 : 0;
    }
    if (patientName && patientName !== '') {
      this.patientName = patientName;
    }
  }

  increaseHit(): void {
    this.ref += 1;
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

  updateNewState(chkNew = '0'): void {
    this.chkNew = chkNew;
  }

  updateLikes(type: 'increase' | 'decrease'): void {
    if (type === 'increase') {
      this.likes += 1;
    }
    if (type === 'decrease') {
      this.likes -= 1;
    }
  }

  updateHero(isHero: boolean): void {
    this.isHero = isHero ? 1 : 0;
  }

  resetContents(): void {
    this.contents = '청맥병원';
  }

  setDeleted(): void {
    this.isDeleted = 1;
    this.uptodate = DayJS(new Date()).unix();
  }
}
