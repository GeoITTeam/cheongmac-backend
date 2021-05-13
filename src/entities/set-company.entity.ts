import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_set_company')
export default class SetCompnayEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'company_no', type: 'varchar', length: 255, default: '' })
  readonly companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly bizNum: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_hp', type: 'varchar', length: 255, default: '' })
  readonly presidentHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_email', type: 'varchar', length: 255, default: '' })
  readonly presidentEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly tel2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly tel3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly fax: string;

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
  readonly upjong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly uptae: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_tel', type: 'varchar', length: 255, default: '' })
  readonly chargeTel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_telline', type: 'varchar', length: 255, default: '' })
  readonly chargeTelline: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_hp', type: 'varchar', length: 255, default: '' })
  readonly chargeHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_email', type: 'varchar', length: 255, default: '' })
  readonly chargeEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly opendate: string;
}
