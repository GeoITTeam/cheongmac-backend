import { BadRequestException, Body, Controller, Get, HttpStatus, NotFoundException, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CompanyDetailDto, UpdateCompanyInput } from '../dtos';
import { toCompanyDetail } from '../extensions';
import { SetCompnayRepository } from '../repositories';

@Controller('Companies')
@ApiTags('Companies')
export default class CompaniesController {
  constructor(private readonly companyRepo: SetCompnayRepository) {}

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

  @Put('')
  @ApiOperation({ summary: '회사정보 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyDetailDto, description: '해당 회사정보가 수정되었습니다.' })
  async updateCompanyAsync(@Body() data: UpdateCompanyInput): Promise<CompanyDetailDto> {
    if (!data) {
      throw new BadRequestException(
        'CompaniesController.updateCompanyAsyncc: 회사정보 변경 데이터를 찾을 수 없습니다.',
      );
    }

    const company = await this.companyRepo.findBySeqAsync(data.seq);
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
      data.receiverTelline.length > 0 ? data.receiverTelline.join() : '',
    );
    await this.companyRepo.updateAsync(company);

    return toCompanyDetail(company);
  }
}
