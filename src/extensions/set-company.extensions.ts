import { CompanyDetailDto } from '../dtos';
import { SetCompnayEntity } from '../entities';

export const toCompanyDetail = (entity: SetCompnayEntity): CompanyDetailDto => ({
  seq: entity.seq,
  companyNo: entity.companyNo,
  company: entity.company,
  president: entity.president,
  tel1: entity.tel1,
  fax: entity.fax,
  zipcode: entity.zipcode,
  addr1: entity.addr1,
  addr2: entity.addr2,
  charge: entity.charge,
  chargeTel: entity.chargeTel,
  receiverTelline: entity.chargeTelline.length !== 0 ? entity.chargeTelline.split(',') : [],
});
