import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DeleteReserveInput, PaginatedItemsViewModel, ReservePreviewDto } from '../dtos';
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

  @Get('paginated')
  @ApiOperation({ summary: 'Paginated 된 온라인 상담 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedReservationsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findPaginatedAsync(pageIndex, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Delete('')
  @ApiOperation({ summary: '온라인 상담 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 상담이 삭제되었습니다.' })
  async deleteReservationAsync(@Body() data: DeleteReserveInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'PopupsController.deleteReservationAsync: 온라인상담 삭제 데이터를 찾을 수 없습니다.',
      );
    }

    const reservation = await this.reserveRepo.findBySeqAsync(data.seq);
    if (!reservation) {
      throw new NotFoundException('PopupsController.deleteReservationAsync: 해당 상담을 찾을 수 없습니다.');
    }

    await this.reserveRepo.deleteByEntityAsync(reservation);

    return true;
  }
}
