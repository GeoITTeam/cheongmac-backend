import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { stringTransformer } from '@/utils';

@Entity('crm_category')
export default class CategoryEntity {
  @ApiProperty({ type: Number })
  @PrimaryGeneratedColumn()
  seq: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  level0: number;

  @ApiProperty({ type: Number })
  @Column({ type: 'int', default: 0 })
  level1: number;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, default: '' })
  @Column({ type: 'varchar', length: 255, default: '', transformer: stringTransformer })
  sTitle: string;
}
