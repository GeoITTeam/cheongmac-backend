import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_board')
export default class BoardEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  readonly fid?: number;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  readonly chknotice?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'forum_id', type: 'varchar', length: 255, default: '' })
  readonly forumId: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  readonly cate1?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  readonly cate2?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  readonly cate3?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly name: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly email?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly homepage?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly tel?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly hp?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_height', type: 'decimal', precision: 10, scale: 2, nullable: true })
  readonly userHeight?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_weight', type: 'decimal', precision: 10, scale: 2, nullable: true })
  readonly userWeight?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly subject: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'subject_color', type: 'varchar', length: 255, nullable: true })
  readonly subjectColor?: string;

  @ApiProperty({ type: String })
  @Column({ type: 'longtext', default: '' })
  readonly contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly savedir: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly userfile: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly attfilename: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly savedir1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly userfile1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly attfilename1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly savedir2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly userfile2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly attfilename2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly savedir3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly userfile3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly attfilename3: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly passwd?: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly uptodate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly ref: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly down: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly down1: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly down2: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly down3: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly thread?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  readonly chksecert?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  readonly chkreplymail?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ type: 'char', length: 3, nullable: true })
  readonly chkdisplay?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ type: 'int', nullable: true })
  readonly vote?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'user_code', type: 'varchar', length: 255, nullable: true })
  readonly userCode?: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_per', type: 'int', nullable: true })
  readonly userPer?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_ip', type: 'varchar', length: 255, default: '' })
  readonly userIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'prev_user_code', type: 'varchar', length: 255, nullable: true })
  readonly prevUserCode: string;
}
