import { CompanyCountInfoDto } from '../dtos';
import { CompanyDetailDto } from '../dtosOld';
import { CompanyEntity } from '../entities';

export const toCompanyDetail = (entity: CompanyEntity): CompanyDetailDto => ({
  seq: entity.id,
  companyNo: entity.businessNumber,
  company: entity.name,
  president: entity.president,
  tel1: entity.tel1,
  fax: entity.fax,
  zipcode: entity.zipcode,
  addr1: entity.address1,
  addr2: entity.address2,
  charge: entity.charge,
  chargeTel: entity.chargePhoneNumber,
});

export const toCompanyCountInfo = (entity: CompanyEntity): CompanyCountInfoDto => ({
  seq: entity.id,
  doctorCount: entity.doctorCount,
  doctorTotalCareer: entity.doctorTotalCareer,
  surgeryCount: entity.surgeryCount,
  patientCount: entity.patientCount,
});
