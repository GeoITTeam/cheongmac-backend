import { ApiProperty } from '@nestjs/swagger';

export class CompanyPreviewDto {
  @ApiProperty({ type: String, maxLength: 255 })
  companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  tel2: string;

  @ApiProperty({ type: String, maxLength: 255 })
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
  chargeTel: string;
}
