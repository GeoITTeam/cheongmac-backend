import { CompanyPreviewDto } from '../dtos';
import { SetCompnayEntity } from '../entities';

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
