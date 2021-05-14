import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ReservePreviewDto } from '../dtos';
import { toReservesPreview } from '../extensions';
import { ReserveRepository } from '../repositories';

@Controller('Reservations')
@ApiTags('Reservations')
export default class ReservationsController {
  constructor(private readonly reserveRepo: ReserveRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 온라인 상담 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getAllReservationsAsync(): Promise<ReservePreviewDto[]> {
    const reserves = await this.reserveRepo.findAllAsync();
    return toReservesPreview(reserves);
  }
}
