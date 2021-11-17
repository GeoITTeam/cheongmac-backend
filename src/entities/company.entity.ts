import { Column, Entity } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import BaseEntity from './base.entity';

@Entity('companies')
export default class CompanyEntity extends BaseEntity {
  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'business_number', type: 'varchar', length: 255 })
  businessNumber: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_phone_number', type: 'varchar', length: 255, default: '' })
  presidentPhoneNumber: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'president_email', type: 'varchar', length: 255, default: '' })
  presidentEmail: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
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
  address1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  address2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255 })
  charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_phone_number', type: 'varchar', length: 255, default: '' })
  chargePhoneNumber: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'charge_email', type: 'varchar', length: 255, default: '' })
  chargeEmail: string;

  updateSettings(
    name: string,
    businessNumber: string,
    president: string,
    tel1: string,
    fax: string,
    zipcode: string,
    address1: string,
    address2: string,
    charge: string,
    chargePhoneNumber: string,
  ): void {
    this.name = name;
    this.businessNumber = businessNumber;
    this.president = president;
    this.tel1 = tel1;
    this.fax = fax;
    this.zipcode = zipcode;
    this.address1 = address1;
    this.address2 = address2;
    this.charge = charge;
    this.chargePhoneNumber = chargePhoneNumber;
  }
}
