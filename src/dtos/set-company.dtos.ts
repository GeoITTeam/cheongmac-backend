import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CompanyDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  fax: string;

  @ApiProperty({ type: String, maxLength: 255 })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  chargeTel: string;

  @ApiProperty({ type: [String] })
  receiverTelline: string[];
}

export class UpdateCompanyInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  fax: string;

  @ApiProperty({ type: String, maxLength: 255 })
  zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  addr2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  charge: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  chargeTel: string;

  @ApiProperty({ type: [String] })
  receiverTelline: string[];
}
