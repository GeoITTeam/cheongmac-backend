import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_set_company')
export default class SetCompnayEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'company_no', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  bizNum: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_hp', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  presidentHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_email', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  presidentEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  tel3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  fax: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  upjong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  uptae: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_tel', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  chargeTel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_telline', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  chargeTelline: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_hp', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  chargeHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_email', type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  chargeEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  opendate: string;

  updateSettings(
    company: string,
    companyNo: string,
    president: string,
    tel1: string,
    fax: string,
    zipcode: string,
    addr1: string,
    addr2: string,
    charge: string,
    chargeTel: string,
    chargeTelline: string,
  ): void {
    this.company = company;
    this.companyNo = companyNo;
    this.president = president;
    this.tel1 = tel1;
    this.fax = fax;
    this.zipcode = zipcode;
    this.addr1 = addr1;
    this.addr2 = addr2;
    this.charge = charge;
    this.chargeTel = chargeTel;
    this.chargeTelline = chargeTelline;
  }
}
