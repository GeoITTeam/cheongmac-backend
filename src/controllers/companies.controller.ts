import { BadRequestException, Body, Controller, Get, HttpStatus, NotFoundException, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CompanyCountInfoDto, UpdateCompanyCountInput } from '../dtos';
import { CompanyDetailDto, UpdateCompanyInput } from '../dtosOld';
import { toCompanyCountInfo, toCompanyDetail } from '../extensions';
import { CompanyRepository } from '../repositories';

@Controller({
  path: 'companies',
  version: '2',
})
@ApiTags('Companies')
export default class CompaniesController {
  constructor(private readonly companyRepo: CompanyRepository) {}

  @Get('first')
  @ApiOperation({ summary: '회사정보 첫번째 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyDetailDto })
  async getFirstCompanyAsync(): Promise<CompanyDetailDto> {
    const company = await this.companyRepo.findFirstAsync();
    if (!company) {
      throw new NotFoundException('CompaniesController.getFirstCompanyAsync: Company not found');
    }

    return toCompanyDetail(company);
  }

  @Get('count')
  @ApiOperation({ summary: '회사의 특정 카운트정보 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyCountInfoDto })
  async getCompanyCountInfoAsync(): Promise<CompanyCountInfoDto> {
    const company = await this.companyRepo.findFirstAsync();
    if (!company) {
      throw new NotFoundException('CompaniesController.getCompanyCountInfoAsync: Company not found');
    }

    return toCompanyCountInfo(company);
  }

  @Put('')
  @ApiOperation({ summary: '회사정보 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyDetailDto, description: '해당 회사정보가 수정되었습니다.' })
  async updateCompanyAsync(@Body() data: UpdateCompanyInput): Promise<CompanyDetailDto> {
    if (!data) {
      throw new BadRequestException(
        'CompaniesController.updateCompanyAsyncc: 회사정보 변경 데이터를 찾을 수 없습니다.',
      );
    }

    const company = await this.companyRepo.findByIdAsync(data.seq);
    if (!company) {
      throw new NotFoundException('CompaniesController.updateCompanyAsync: 해당 회사를 찾을 수 없습니다.');
    }

    company.updateSettings(
      data.company,
      data.companyNo,
      data.president,
      data.tel1,
      data.fax,
      data.zipcode,
      data.addr1,
      data.addr2,
      data.charge,
      data.chargeTel,
    );
    await this.companyRepo.updateAsync(company);

    return toCompanyDetail(company);
  }

  @Put('count')
  @ApiOperation({ summary: '회사정보 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 회사정보가 수정되었습니다.' })
  async updateCompanyCountAsync(@Body() data: UpdateCompanyCountInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'CompaniesController.updateCompanyCountAsyncc: 회사정보 변경 데이터를 찾을 수 없습니다.',
      );
    }

    const company = await this.companyRepo.findByIdAsync(data.seq);
    if (!company) {
      throw new NotFoundException('CompaniesController.updateCompanyAsync: 해당 회사를 찾을 수 없습니다.');
    }

    company.updateCountInfo(data.doctorCount, data.doctorTotalCareer, data.surgeryCount, data.patientCount);
    await this.companyRepo.updateAsync(company);

    return true;
  }
}
