import DayJS from 'dayjs';
import Timezonelugin from 'dayjs/plugin/timezone';
import UTCPlugin from 'dayjs/plugin/utc';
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
import { ReserveEntity, SMSSendEntity } from '../entities';
import { toReserveDetail, toReservesPreview } from '../extensions';
import { ReserveRepository, SetCompnayRepository, SMSSendRepository } from '../repositories';
import { Cafe24SMSService } from '../shared/services';

DayJS.extend(Timezonelugin);
DayJS.extend(UTCPlugin);

@Controller('Reservations')
@ApiTags('Reservations')
export default class ReservationsController {
  constructor(
    private readonly companyRepo: SetCompnayRepository,
    private readonly reserveRepo: ReserveRepository,
    private readonly smsRepo: SMSSendRepository,
    private readonly smsSvc: Cafe24SMSService,
  ) {}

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

    const newEntity = new ReserveEntity(
      data.subject,
      data.userName,
      data.contents,
      data.isPublic ? 'reserve_open' : 'reserve',
      data.userHP,
      data.password,
    );
    const newReserve = await this.reserveRepo.createAsync(newEntity);

    await this.sendReserveAlarmAsync(data.userName);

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

  private async sendReserveAlarmAsync(userName: string): Promise<void> {
    const company = await this.companyRepo.findFirstAsync();
    if (!company || company.chargeTelline.length === 0) {
      return;
    }

    const currentKoreaHour = DayJS().tz('Asia/Seoul').hour();
    // PM 7 ~ AM 6 일때는 예약문자로 보냄
    const needReserve = currentKoreaHour > 19 || currentKoreaHour < 7;
    // 예약일은 보낸시각이 19~23시 일 경우 다음날 8시 00분
    // 보낸시각이 0~6시 일 경우 같은날 8시 00분
    const reserveDate =
      currentKoreaHour > 19
        ? DayJS()
            .tz('Asia/Seoul')
            .add(1, 'days')
            .set('hours', 8)
            .set('minutes', 0)
            .set('seconds', 0)
            .format('YYYY-MM-DD HH:mm:ss')
        : DayJS().tz('Asia/Seoul').set('hours', 8).set('minutes', 0).set('seconds', 0).format('YYYY-MM-DD HH:mm:ss');

    for await (const toHP of company.chargeTelline.split(',')) {
      const msg = `${userName}님께서 온라인상담을 신청하셨습니다.`;
      const remainingCount = await this.smsSvc.sendSMSAsync(toHP, msg, needReserve ? new Date(reserveDate) : undefined);
      if (remainingCount) {
        const newEntity = new SMSSendEntity('온라인상담발송', userName, toHP, process.env.CAFE24_SMS_FROM ?? '', msg);
        await this.smsRepo.createAsync(newEntity);
      }
    }
  }
}
