import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DeleteReserveCounselInput, ReserveCounselPreviewDto } from '../dtos';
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

  @Delete('')
  @ApiOperation({ summary: '온라인 상담 답변 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 답변이 삭제되었습니다.' })
  async deleteCounselAsync(@Body() data: DeleteReserveCounselInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('PopupsController.deleteReservationAsync: 답변 삭제 데이터를 찾을 수 없습니다.');
    }

    const counsel = await this.counselRepo.findBySeqAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('PopupsController.deleteCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }

    await this.counselRepo.deleteByEntityAsync(counsel);

    return true;
  }
}
