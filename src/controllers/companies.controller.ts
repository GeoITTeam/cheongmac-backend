import { Controller, Get, HttpStatus, NotFoundException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CompanyPreviewDto } from '../dtos';
import { toCompanyPreview } from '../extensions';
import { SetCompnayRepository } from '../repositories';

@Controller('Companies')
@ApiTags('Companies')
export default class CompaniesController {
  constructor(private readonly companyRepo: SetCompnayRepository) {}

  @Get('')
  @ApiOperation({ summary: '회사정보 첫번째 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: CompanyPreviewDto })
  async getFirstCompanyAsync(): Promise<CompanyPreviewDto> {
    const company = await this.companyRepo.getFirstAsync();
    if (!company) {
      throw new NotFoundException('CompaniesController.getFirstCompanyAsync: Company not found');
    }

    return toCompanyPreview(company);
  }
}
