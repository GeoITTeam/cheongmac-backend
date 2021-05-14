import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_reserve')
export default class ReserveEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly uid: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly cate?: string;

  @ApiProperty({ type: String, maxLength: 3, nullable: true })
  @Column({ name: 'office_position', type: 'char', length: 3, nullable: true })
  readonly officePosition?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly regdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly regtime: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, default: '' })
  readonly userCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_name', type: 'varchar', length: 255, default: '' })
  readonly userName: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_age', type: 'int', nullable: true })
  readonly userAge?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_height', type: 'decimal', precision: 10, scale: 2, nullable: true })
  readonly userHeight?: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_weight', type: 'decimal', precision: 10, scale: 2, nullable: true })
  readonly userWeight?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'user_tel', type: 'varchar', length: 255, nullable: true })
  readonly userTel?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_email', type: 'varchar', length: 255, default: '' })
  readonly userEmail: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ type: 'varchar', length: 255, nullable: true })
  readonly area?: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'interest_key', type: 'varchar', length: 255, nullable: true })
  readonly interestKey?: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  readonly contents: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly etc: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  readonly memo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly chkstate: string;

  @ApiProperty({ type: Number })
  @Column({ name: 'chkstate_etc', type: 'int', default: 0 })
  readonly chkstateEtc: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'talk_user', type: 'varchar', length: 255, default: '' })
  readonly talkUser: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '' })
  readonly joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '' })
  readonly joinMotiveEtc: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly signdate: number;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly chk: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly resdate: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly restime: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly chkresend: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0' })
  readonly memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0' })
  readonly memTargetOp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'remote_ip', type: 'varchar', length: 255, default: '' })
  readonly remoteIp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly passwd: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'forum_id', type: 'varchar', length: 255, default: '' })
  readonly forumId: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '0' })
  readonly chksecert: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly ref: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'tmp_keyt', type: 'varchar', length: 255, default: '' })
  readonly tmpKey: string;
}
