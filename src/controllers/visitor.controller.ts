import { Controller, Get, HttpStatus, Query, BadRequestException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiQuery } from '@nestjs/swagger';
import { VisitorRepository } from '@/repositories';
import { VisitorDto } from '@/dtos/visitor.dtos';

@Controller({
  path: 'powerVisitor',
  version: '2',
})
@ApiTags('Visitor')
export default class VisitorController {
  constructor(private readonly visitorRepository: VisitorRepository) {}

  @Get('rankByIp')
  @ApiOperation({ summary: '특정 기간 동안 파워링크로 접속한 동일 IP의 방문 횟수를 내림차순으로 정렬합니다.' })
  @ApiQuery({ name: 'from', type: String, required: true, description: 'YYYY-MM-DD' })
  @ApiQuery({ name: 'end', type: String, required: true, description: 'YYYY-MM-DD' })
  @ApiQuery({
    name: 'ip',
    type: String,
    required: false,
    description: '000.000.000.000 (값이 있을 경우 page는 1로 고정)',
  })
  @ApiQuery({ name: 'page', type: Number, required: false, description: '기본 1 / 페이지당 10개' })
  @ApiResponse({ status: HttpStatus.OK, type: [VisitorDto] })
  async getAllVisitorsAsync(
    @Query('from') from: string,
    @Query('end') end: string,
    @Query('ip') ip?: string,
    @Query('page') page?: string,
  ): Promise<VisitorDto[]> {
    const ipGiven = !!ip && ip.trim() !== '';
    const rawPage = Number(page);
    let effectivePage = 1;

    switch (ipGiven) {
      case true:
        effectivePage = 1;
        break;
      default: {
        switch (Number.isFinite(rawPage) && rawPage > 0) {
          case true:
            effectivePage = rawPage;
            break;
          default:
            effectivePage = 1;
            break;
        }
        break;
      }
    }

    switch (true) {
      case !from || !end:
        throw new BadRequestException('from, end는 필수입니다.');
      default:
        break;
    }

    return await this.visitorRepository.findRankByIpAsync({ from, end, ip, page: effectivePage });
  }
}
