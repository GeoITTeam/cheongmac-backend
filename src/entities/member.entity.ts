import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export type CalendarType = '0' | '1' | '2';
export type CheckEmailType = '0' | '1' | '2';
export type CheckSMSType = '0' | '1' | '2';

@Entity('crm_member')
export default class MemberEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'user_group', type: 'int', nullable: true })
  readonly userGroup?: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255 })
  readonly userCode: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'user_type', type: 'char', length: 3, default: '9' })
  readonly userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  @Index({ unique: true })
  readonly id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  readonly passwd: string;

  @ApiProperty({ type: Number, nullable: true })
  @Column({ name: 'pw_question', type: 'int', nullable: true })
  readonly pwQuestion?: number;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'pw_answer', type: 'varchar', length: 255, nullable: true })
  readonly pwAnswer?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly jumin: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ type: 'char', length: 3, default: '9' })
  readonly sex: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly age: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly tel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly hp: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
  })
  readonly chksms: CheckSMSType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly sido: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly gugun: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly dong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_id', type: 'varchar', length: 255, default: '' })
  readonly emailId: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'email_domain', type: 'varchar', length: 255, default: '' })
  readonly emailDomain: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '2',
  })
  readonly chkemail: CheckEmailType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly birthday: string;

  @ApiProperty({ enum: ['0', '1', '2'] })
  @Column({
    type: 'enum',
    enum: ['0', '1', '2'],
    default: '0',
  })
  readonly calendar: CalendarType;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly duty: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive', type: 'varchar', length: 255, default: '' })
  readonly joinMotive: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'join_motive_etc', type: 'varchar', length: 255, default: '' })
  readonly joinMotiveEtc: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly interest: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly signdate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly modifydate: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 9 })
  readonly per: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly visit: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly lastlogindate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly connIP: string;

  @ApiProperty({ type: String })
  @Column({ type: 'text', default: '' })
  readonly etc: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  @Column({ name: 'LOCALADMIN', type: 'varchar', length: 255, nullable: true })
  readonly localadmin?: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_user_code', type: 'varchar', length: 255, default: '' })
  readonly recommUserCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'recomm_name', type: 'varchar', length: 255, default: '' })
  readonly recommName: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_int', type: 'char', length: 3, default: '0' })
  readonly memTargetInt: string;

  @ApiProperty({ type: String, maxLength: 3 })
  @Column({ name: 'mem_target_op', type: 'char', length: 3, default: '0' })
  readonly memTargetOp: string;
}
