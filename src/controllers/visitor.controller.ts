import { Controller, Get, HttpStatus, Query, BadRequestException, Param } from '@nestjs/common';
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
  @ApiQuery({
    name: 'keyword',
    type: String,
    required: false,
    description: '검색 키워드(값이 있을 경우 page는 1로 고정)',
  })
  @ApiQuery({ name: 'page', type: Number, required: false, description: '기본 1 / 페이지당 10개' })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        items: [
          {
            id: 1,
            userIp: '127.0.0.1',
            keyword: '예시',
            city: '부산',
            dong: '해운대',
            latitude: '35.1587',
            longitude: '129.1604',
            provider: 'KT',
            platform: 'Mozilla/5.0 ...',
            createdAt: '2025-09-07T08:50:48.000Z',
            updatedAt: '2025-09-07T08:50:48.000Z',
            visitCount: 3,
            totalPages: 12,
            keywordStats: [],
            platformDeviceType: 'mobile',
            platformDeviceModel: 'iPhone',
          },
        ],
        totalItems: 118,
      },
    },
  })
  async getAllVisitorsAsync(
    @Query('from') from: string,
    @Query('end') end: string,
    @Query('ip') ip?: string,
    @Query('keyword') keyword?: string,
    @Query('page') page?: string,
  ): Promise<{ items: VisitorDto[]; totalItems: number }> {
    const ipGiven = !!ip && ip.trim() !== '';
    const kwGiven = !!keyword && keyword.trim() !== '';
    const rawPage = Number(page);
    let effectivePage = 1;

    switch (true) {
      case ipGiven:
      case kwGiven:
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

    return await this.visitorRepository.findRankByIpAsync({ from, end, ip, keyword, page: effectivePage });
  }

  @Get('history/:userIp')
  @ApiOperation({
    summary:
      '특정 IP값의 방문 기록을 created_at 기준 내림차순으로 조회합니다. 날짜(from/end)가 있으면 기간 필터, 없으면 전체.',
  })
  @ApiQuery({ name: 'from', type: String, required: false, description: 'YYYY-MM-DD (선택)' })
  @ApiQuery({ name: 'end', type: String, required: false, description: 'YYYY-MM-DD (선택)' })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        items: [
          {
            id: 1,
            userIp: '127.0.0.1',
            keyword: '예시',
            city: '부산',
            dong: '해운대',
            latitude: '35.1587',
            longitude: '129.1604',
            provider: 'KT',
            platform: 'Mozilla/5.0 ...',
            createdAt: '2025-09-07T08:50:48.000Z',
            updatedAt: '2025-09-07T08:50:48.000Z',
            visitCount: 1,
            totalPages: 1,
            keywordStats: [],
            platformDeviceType: 'unknown',
            platformDeviceModel: '',
          },
        ],
        totalItems: 27,
      },
    },
  })
  async getVisitorHistoryByIpAsync(
    @Param('userIp') userIp: string,
    @Query('from') from?: string,
    @Query('end') end?: string,
  ): Promise<{ items: VisitorDto[]; totalItems: number }> {
    switch (userIp?.trim() !== '') {
      case true:
        break;
      default:
        throw new BadRequestException('userIp는 필수입니다.');
    }

    return await this.visitorRepository.findHistoryByIpAsync(userIp, { from, end });
  }

  @Get('rankByTime')
  @ApiOperation({
    summary:
      '단일 날짜에서 (선택: 특정 키워드) 방문 로그를 1시간 단위 · 디바이스별 · 키워드별로 묶어 IP 카운트(KST 기준)',
  })
  @ApiQuery({ name: 'date', type: String, required: true, description: 'YYYY-MM-DD (KST)' })
  @ApiQuery({
    name: 'keyword',
    type: String,
    required: false,
    description: '검색 키워드(선택, 미지정 시 모든 키워드 포함)',
  })
  @ApiQuery({
    name: 'device',
    type: String,
    required: false,
    description: '선택: pc|mobile|tablet|unknown (지정 시 해당 디바이스만 반환)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        items: [
          {
            hour: 11,
            hourLabel: '11시~12시',
            device: 'mobile',
            keyword: '청맥병원',
            ipCounts: [
              { ip: '211.106.254.67', count: 2 },
              { ip: '211.235.96.141', count: 1 },
            ],
          },
          {
            hour: 11,
            hourLabel: '11시~12시',
            device: 'pc',
            keyword: '하지정맥류치료',
            ipCounts: [{ ip: '211.193.97.80', count: 1 }],
          },
        ],
      },
    },
  })
  async getHourlyRankByKeywordAsync(
    @Query('date') date: string,
    @Query('keyword') keyword?: string,
    @Query('device') device?: 'pc' | 'mobile' | 'tablet' | 'unknown',
  ): Promise<{
    items: Array<{
      hour: number;
      hourLabel: string;
      device: string;
      keyword: string;
      ipCounts: Array<{ ip: string; count: number }>;
    }>;
  }> {
    switch (true) {
      case !date:
        throw new BadRequestException('date는 필수입니다.');
      default:
        break;
    }

    return await this.visitorRepository.findHourlyIpCountsByKeywordAsync({
      date,
      keyword,
      device,
    });
  }

  @Get('stats')
  @ApiOperation({
    summary: '해당 기간(KST) 동안 키워드/IP/시간대/도시/지역 TOP 통계',
  })
  @ApiQuery({ name: 'from', type: String, required: true, description: 'YYYY-MM-DD (KST)' })
  @ApiQuery({ name: 'end', type: String, required: true, description: 'YYYY-MM-DD (KST)' })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        topKeywords: [{ keyword: '청맥병원', count: 123 }],
        topIps: [{ ip: '1.2.3.4', count: 45 }],
        topHours: [{ hour: 11, hourLabel: '11시~12시', count: 67 }],
        topCities: [{ region: '부산광역시', count: 12 }],
        topRegions: [{ region: '부산광역시 부산진구 부전2동', count: 12 }],
      },
    },
  })
  async getStatsAsync(
    @Query('from') from: string,
    @Query('end') end: string,
  ): Promise<{
    topKeywords: Array<{ keyword: string; count: number }>;
    topIps: Array<{ ip: string; count: number }>;
    topHours: Array<{ hour: number; hourLabel: string; count: number }>;
    topCities: Array<{ city: string; count: number }>;
    topRegions: Array<{ region: string; count: number }>;
  }> {
    switch (true) {
      case !from || !end:
        throw new BadRequestException('from, end는 필수입니다.');
      default:
        break;
    }

    return await this.visitorRepository.findStatsAsync({ from, end });
  }

  @Get('historyByKeywordExact')
  @ApiOperation({
    summary: '키워드 완전 일치 방문 기록(정렬 asc|desc, 기본 desc)',
  })
  @ApiQuery({ name: 'keyword', type: String, required: true, description: '완전 일치 키워드' })
  @ApiQuery({
    name: 'sort',
    type: String,
    required: false,
    description: 'asc | desc (기본 desc)',
  })
  @ApiQuery({
    name: 'page',
    type: Number,
    required: false,
    description: '기본 1 / 페이지당 10개',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        items: [
          {
            id: 1,
            userIp: '127.0.0.1',
            keyword: '청맥병원',
            city: '부산',
            dong: '해운대',
            latitude: '35.1587',
            longitude: '129.1604',
            provider: 'KT',
            platform: 'Mozilla/5.0 ...',
            createdAt: '2025-09-07T08:50:48.000Z',
            updatedAt: '2025-09-07T08:50:48.000Z',
            visitCount: 1,
            totalPages: 8,
            keywordStats: [],
            platformDeviceType: 'desktop',
            platformDeviceModel: '',
          },
        ],
        totalItems: 73,
      },
    },
  })
  async getHistoryByKeywordExactAsync(
    @Query('keyword') keyword: string,
    @Query('sort') sort?: 'asc' | 'desc',
    @Query('page') page?: string,
  ): Promise<{ items: VisitorDto[]; totalItems: number }> {
    switch (true) {
      case !!keyword && keyword.trim() !== '':
        break;
      default:
        throw new BadRequestException('keyword는 필수입니다.');
    }

    const p = Number(page);
    const effectivePage = Number.isFinite(p) && p > 0 ? p : 1;

    return await this.visitorRepository.findHistoryByKeywordExactAsync({
      keyword,
      sort,
      page: effectivePage,
    });
  }

  @Get('statsByKeywordMonthly')
  @ApiOperation({
    summary: '해당 기간(KST) 동안 월별 키워드 유입 TOP 통계',
  })
  @ApiQuery({ name: 'from', type: String, required: true, description: 'YYYY-MM (KST)' })
  @ApiQuery({ name: 'end', type: String, required: true, description: 'YYYY-MM (KST)' })
  @ApiResponse({
    status: HttpStatus.OK,
    schema: {
      example: {
        items: [
          {
            month: 'TOTAL',
            keywords: [
              { keyword: '청맥병원', count: 614 },
              { keyword: '부산청맥병원', count: 133 },
            ],
          },
        ],
      },
    },
  })
  async getStatsByKeywordMonthlyAsync(
    @Query('from') from: string,
    @Query('end') end: string,
  ): Promise<{
    items: Array<{
      month: string;
      keywords: Array<{ keyword: string; count: number }>;
    }>;
  }> {
    const isValidMonth = (v: string): boolean => {
      const s = String(v ?? '').trim();
      return /^\d{4}-\d{2}$/.test(s) || /^\d{4}-\d{2}-\d{2}$/.test(s);
    };

    switch (true) {
      case !from || !end:
        throw new BadRequestException('from, end는 필수입니다.');
      case !isValidMonth(from) || !isValidMonth(end):
        throw new BadRequestException('from, end는 YYYY-MM 형식이어야 합니다. (또는 YYYY-MM-DD)');
      default:
        break;
    }

    return await this.visitorRepository.findStatsByKeywordMonthlyAsync({ from, end });
  }
}
