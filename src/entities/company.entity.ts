import { Column, Entity } from 'typeorm';
import BaseEntity from './base.entity';

@Entity('companies')
export class CompanyEntity extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ name: 'business_number', type: 'varchar', length: 255 })
  businessNumber: string;

  @Column({ type: 'varchar', length: 255 })
  president: string;

  @Column({ name: 'president_phone_number', type: 'varchar', length: 255, default: '' })
  presidentPhoneNumber: string;

  @Column({ name: 'president_email', type: 'varchar', length: 255, default: '' })
  presidentEmail: string;

  @Column({ type: 'varchar', length: 255 })
  tel1: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  tel2: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  tel3: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  fax: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  zipcode: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  address1: string;

  @Column({ type: 'varchar', length: 255, default: '' })
  address2: string;

  @Column({ type: 'varchar', length: 255 })
  charge: string;

  @Column({ name: 'charge_phone_number', type: 'varchar', length: 255, default: '' })
  chargePhoneNumber: string;

  @Column({ name: 'charge_email', type: 'varchar', length: 255, default: '' })
  chargeEmail: string;

  @Column({ name: 'doctor_count', type: 'int', default: 0 })
  doctorCount: number;

  @Column({ name: 'doctor_total_career', type: 'int', default: 0 })
  doctorTotalCareer: number;

  @Column({ name: 'surgery_count', type: 'int', default: 0 })
  surgeryCount: number;

  @Column({ name: 'patient_count', type: 'int', default: 0 })
  patientCount: number;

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

  updateCountInfo(doctorCount: number, doctorTotalCareer: number, surgeryCount: number, patientCount: number): void {
    this.doctorCount = doctorCount;
    this.doctorTotalCareer = doctorTotalCareer;
    this.surgeryCount = surgeryCount;
    this.patientCount = patientCount;
  }
}
