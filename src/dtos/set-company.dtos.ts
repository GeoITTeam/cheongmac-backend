import { ApiProperty } from '@nestjs/swagger';
import { SetCompnayEntity } from '../entities';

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

export const toCompanyPreview = (entity: SetCompnayEntity): CompanyPreviewDto => ({
  companyNo: entity.companyNo,
  company: entity.company,
  president: entity.president,
  tel1: entity.tel1,
  tel2: entity.tel2,
  fax: entity.fax,
  zipcode: entity.zipcode,
  addr1: entity.addr1,
  addr2: entity.addr2,
  charge: entity.charge,
  chargeTel: entity.chargeTel,
});

export const toCompaniesPreview = (entities: SetCompnayEntity[]): CompanyPreviewDto[] =>
  entities.map((e) => toCompanyPreview(e));
