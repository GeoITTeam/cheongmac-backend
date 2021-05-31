import { Controller, Get, HttpStatus, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ReserveCounselPreviewDto } from '../dtos';
import { toReserveCounselsPreview } from '../extensions';
import { ReserveCounselRepository } from '../repositories';

@Controller('Counsels')
@ApiTags('Counsels')
export default class CounselsController {
  constructor(private readonly counselRepo: ReserveCounselRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 온라인 상담 답변 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [ReserveCounselPreviewDto] })
  async getAllCounselsAsync(): Promise<ReserveCounselPreviewDto[]> {
    const counsels = await this.counselRepo.findAllAsync();
    return toReserveCounselsPreview(counsels);
  }

  @Get('uid/:uid')
  @ApiOperation({ summary: '특정 상담의 답변 데이터 불러오기 by uid' })
  @ApiResponse({ status: HttpStatus.OK, type: [ReserveCounselPreviewDto] })
  async getCounselsByUidAsync(@Param('uid') uid: string): Promise<ReserveCounselPreviewDto[]> {
    const counsels = await this.counselRepo.findMulitpleByUidAsync(uid);

    return toReserveCounselsPreview(counsels);
  }
}
