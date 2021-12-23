import { Column, Entity } from 'typeorm';
import BaseEntity from './base.entity';

@Entity('verifications_phone')
export class VerificationPhoneEntity extends BaseEntity {
  @Column({ name: 'phone_number', type: 'varchar', length: 255 })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  constructor(phoneNumber: string, code: string) {
    super();
    this.phoneNumber = phoneNumber;
    this.code = code;
  }

  setCode(code: string): void {
    this.code = code;
  }
}
