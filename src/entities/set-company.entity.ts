import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_set_company')
export default class SetCompnayEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'company_no', type: 'varchar', length: 255, default: '' })
  companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  bizNum: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_hp', type: 'varchar', length: 255, default: '' })
  presidentHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_email', type: 'varchar', length: 255, default: '' })
  presidentEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  tel2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  tel3: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  fax: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  upjong: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  uptae: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_tel', type: 'varchar', length: 255, default: '' })
  chargeTel: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_telline', type: 'varchar', length: 255, default: '' })
  chargeTelline: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_hp', type: 'varchar', length: 255, default: '' })
  chargeHp: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_email', type: 'varchar', length: 255, default: '' })
  chargeEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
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
