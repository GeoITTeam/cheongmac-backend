import { ApiProperty } from '@nestjs/swagger';
import { SetCompnayEntity } from '../entities';

export class CompanyPreviewDto {
  @ApiProperty({ type: String, maxLength: 255 })
  readonly companyNo: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly company: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly president: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly tel1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly tel2: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly fax: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly zipcode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly addr1: string;

  @ApiProperty({ type: String, maxLength: 255 })
  readonly addr2: string;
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
});

export const toCompaniesPreview = (entities: SetCompnayEntity[]): CompanyPreviewDto[] =>
  entities.map((e) => toCompanyPreview(e));
