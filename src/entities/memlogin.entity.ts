import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('crm_memlogin')
export default class MemLoginEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  readonly seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ name: 'user_code', type: 'varchar', length: 255, default: '' })
  readonly userCode: string;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  readonly connDate: number;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly connIP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly connAgent: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @Column({ type: 'varchar', length: 255, default: '' })
  readonly connReferer: string;
}
