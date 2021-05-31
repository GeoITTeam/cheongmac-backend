import { Controller, Get, HttpStatus, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PaginatedItemsViewModel, ReservePreviewDto } from '../dtos';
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
}
