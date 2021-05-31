import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Query,
  Param,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateReserveInput,
  DeleteReserveInput,
  PaginatedItemsViewModel,
  ReserveDetailDto,
  ReservePreviewDto,
} from '../dtos';
import { ReserveEntity } from '../entities';
import { toReserveDetail, toReservesPreview } from '../extensions';
import { MemberRepository, ReserveRepository } from '../repositories';

@Controller('Reservations')
@ApiTags('Reservations')
export default class ReservationsController {
  constructor(private readonly memberRepo: MemberRepository, private readonly reserveRepo: ReserveRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 온라인 상담 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getAllReservationsAsync(): Promise<ReservePreviewDto[]> {
    const reserves = await this.reserveRepo.findAllAsync();
    return toReservesPreview(reserves);
  }

  @Get('uid/:uid')
  @ApiOperation({ summary: '특정 상담 데이터 불러오기 by uid' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationByUidAsync(@Param('uid') uid: string): Promise<ReserveDetailDto> {
    const reserve = await this.reserveRepo.findByUidAsync(uid);
    if (!reserve) {
      throw new NotFoundException('ReservationsController.getReservationByUidAsync: 해당 상담을 찾을 수 없습니다.');
    }

    return toReserveDetail(reserve);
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
    const [reserves, totalItems] = await this.reserveRepo.findPaginatedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Post('')
  @ApiOperation({ summary: '상담 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto, description: '새로운 상담이 등록되었습니다.' })
  async createReservationAsync(@Body() data: CreateReserveInput): Promise<ReserveDetailDto> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.createReservationAsync: 상담생성 데이터를 찾을 수 없습니다.',
      );
    }

    const user = await this.memberRepo.findBySeqAsync(data.userSeq);
    if (!user) {
      throw new NotFoundException(
        'ReservationsController.createReservationAsync: 상담 요청자 데이터를 찾을 수 없습니다.',
      );
    }
    const newEntity = new ReserveEntity(
      data.subject,
      user.name,
      data.contents,
      data.isPublic ? 'reserve_open' : 'reserve',
      user.hp,
      data.password,
    );
    const newReserve = await this.reserveRepo.createAsync(newEntity);

    return toReserveDetail(newReserve);
  }

  @Delete('')
  @ApiOperation({ summary: '온라인 상담 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 상담이 삭제되었습니다.' })
  async deleteReservationAsync(@Body() data: DeleteReserveInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.deleteReservationAsync: 온라인상담 삭제 데이터를 찾을 수 없습니다.',
      );
    }

    const reservation = await this.reserveRepo.findBySeqAsync(data.seq);
    if (!reservation) {
      throw new NotFoundException('ReservationsController.deleteReservationAsync: 해당 상담을 찾을 수 없습니다.');
    }

    await this.reserveRepo.deleteByEntityAsync(reservation);

    return true;
  }
}
