import { Controller, Get, HttpStatus, NotFoundException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CompanyDetailDto } from '../dtos';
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
    const company = await this.companyRepo.getFirstAsync();
    if (!company) {
      throw new NotFoundException('CompaniesController.getFirstCompanyAsync: Company not found');
    }

    return toCompanyDetail(company);
  }
}
