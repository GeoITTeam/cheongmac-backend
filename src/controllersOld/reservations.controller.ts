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
  Put,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateReserveInput,
  CreateReserveTelInput,
  DeleteReserveInput,
  IncreaseReserveHitInput,
  PaginatedItemsViewModel,
  ReserveDetailDto,
  ReserveDetailWithCounselDto,
  ReservePreviewDto,
  ReserveTelPreviewDto,
  UpdateReserveCheckStateInput,
} from '../dtosOld';
import { AlertEntity, ReserveEntity, SMSSendEntity } from '../entitiesOld';
import { toReserveDetail, toReservesPreview, toReservesTelPreview, toReserveDetailWithCounsel } from '../extensionsOld';
import {
  AlertRepositoryOld,
  ReserveRepositoryOld,
  ReserveCounselRepositoryOld,
  SMSSendRepositoryOld,
  TelLineRepositoryOld,
} from '../repositoriesOld';
import { Cafe24SMSService, PusherService } from '../shared/services';
import { getDayType, getNeedReserve, getReserveDate } from '../utils';

DayJS.extend(Timezonelugin);
DayJS.extend(UTCPlugin);

@Controller({
  path: 'Reservations',
  version: '1',
})
@ApiTags('Reservations')
export default class ReservationsController {
  constructor(
    private readonly alertRepo: AlertRepositoryOld,
    private readonly counselRepo: ReserveCounselRepositoryOld,
    private readonly reserveRepo: ReserveRepositoryOld,
    private readonly smsRepo: SMSSendRepositoryOld,
    private readonly telRepo: TelLineRepositoryOld,
    private readonly smsSvc: Cafe24SMSService,
    private readonly pusherSvc: PusherService,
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

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 상담 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationBySeqAsync(@Param('seq') seq: number): Promise<ReserveDetailDto> {
    const reserve = await this.reserveRepo.findBySeqAsync(seq);
    if (!reserve) {
      throw new NotFoundException('ReservationsController.getReservationBySeqAsync: 해당 상담을 찾을 수 없습니다.');
    }

    return toReserveDetail(reserve);
  }

  @Get('seq/:seq/hashedPass/:password')
  @ApiOperation({ summary: '특정 상담 데이터 불러오기 by seq (비공개)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationBySeqAndPassAsync(
    @Param('seq') seq: number,
    @Param('password') password: string,
  ): Promise<ReserveDetailDto> {
    const reserve = await this.reserveRepo.findBySeqAsync(seq);
    if (!reserve) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqAndPassAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }
    if (reserve.passwd !== password) {
      throw new UnauthorizedException(
        'ReservationsController.getReservationBySeqAndPassAsync: 비밀번호가 일치하지 않습니다.',
      );
    }

    return toReserveDetail(reserve);
  }

  @Get('with/counsel/seq/:seq')
  @ApiOperation({ summary: '특정 상담 데이터 불러오기 by seq (답변 포함)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailWithCounselDto })
  async getReservationBySeqWithCounselAsync(@Param('seq') seq: number): Promise<ReserveDetailWithCounselDto> {
    const reserve = await this.reserveRepo.findBySeqAsync(seq);
    if (!reserve) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqWithCounselAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }
    const counsel = await this.counselRepo.findByUidAsync(reserve.uid);

    return toReserveDetailWithCounsel(reserve, counsel);
  }

  @Get('with/counsel/seq/:seq/hashedPass/:password')
  @ApiOperation({ summary: '특정 상담 데이터 불러오기 by seq (답변 포함 - 비공개)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailWithCounselDto })
  async getReservationBySeqAndPassWithCounselAsync(
    @Param('seq') seq: number,
    @Param('password') password: string,
  ): Promise<ReserveDetailWithCounselDto> {
    const reserve = await this.reserveRepo.findBySeqAsync(seq);
    if (!reserve) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqAndPassWithCounselAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }
    if (reserve.passwd !== password) {
      throw new UnauthorizedException(
        'ReservationsController.getReservationBySeqAndPassWithCounselAsync: 비밀번호가 일치하지 않습니다.',
      );
    }

    const counsel = await this.counselRepo.findByUidAsync(reserve.uid);

    return toReserveDetailWithCounsel(reserve, counsel);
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
    const [reserves, totalItems] = await this.reserveRepo.findOnlineAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Get('paginated/tel')
  @ApiOperation({ summary: 'Paginated 된 전화 상담 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedReservationsTelAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReserveTelPreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findTelAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesTelPreview(reserves));
  }

  @Get('contains/name/type/:searchType')
  @ApiOperation({ summary: 'name 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['online', 'tel'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getReservationsContainNameAsync(
    @Param('searchType') searchType: 'online' | 'tel',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findContainsByUserNameAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['online', 'tel'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getReservationsContainSubjectAsync(
    @Param('searchType') searchType: 'online' | 'tel',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findContainsBySubjectAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Get('contains/contents/type/:searchType')
  @ApiOperation({ summary: 'contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['online', 'tel'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getReservationsContainContentsAsync(
    @Param('searchType') searchType: 'online' | 'tel',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findContainsByContentsAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );
    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Get('contains/both/type/:searchType')
  @ApiOperation({ summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'searchType', enum: ['online', 'tel'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getReservationsContainBothAsync(
    @Param('searchType') searchType: 'online' | 'tel',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findContainsBySubjectAndContentsAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );

    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toReservesPreview(reserves));
  }

  @Get('contains/both/counsel/type/:searchType')
  @ApiOperation({
    summary: 'subject 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 데이터 불러오기 (댓글검색 포함)',
  })
  @ApiParam({ name: 'searchType', enum: ['online', 'tel'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [ReservePreviewDto] })
  async getReservationsContainBothWithCounselAsync(
    @Param('searchType') searchType: 'online' | 'tel',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<ReservePreviewDto>> {
    const [reserves, totalItems] = await this.reserveRepo.findContainsBySubjectAndContentsAsync(
      query,
      searchType,
      pageIndex * pageSize,
      pageSize,
    );

    if (reserves.length < pageSize) {
      // MARK: 본문에 검색어를 포함하는 아이템을 최우선으로 불러온 후, pageSize 보다 검색된 양이 적을 경우
      // 답글에서 검색어를 포함하는 글을 찾아 비어있는 갯수만큼 리스트를 업데이트
      // 단, removedDuplicatedCounselsUid 를 통해 이미 본문에서 검색된 게시글은 중복되므로 제거한 후 비어있는 갯수만큼 업데이트
      const [counsels, totalCounsels] = await this.counselRepo.findContainsByContentsAsync(query);
      const removedDuplicatedCounselsUid = counsels
        .map((c) => c.uid)
        .filter((val) => !reserves.map((r) => r.uid).includes(val));
      const validUids = removedDuplicatedCounselsUid.slice(0, pageSize - reserves.length);
      const reservesRelatedCounsels = await this.reserveRepo.findByUidsAsync(validUids);
      const totalReserves = [...reserves, ...reservesRelatedCounsels];

      return new PaginatedItemsViewModel(
        pageIndex,
        pageSize,
        totalItems + validUids.length,
        toReservesPreview(totalReserves),
      );
    }

    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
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
    await this.sendPushOnlineAsync(newReserve.uid, data.userName);

    return toReserveDetail(newReserve);
  }

  @Post('tel')
  @ApiOperation({ summary: '전화상담 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 전화상담이 등록되었습니다.' })
  async createReservationTelAsync(@Body() data: CreateReserveTelInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.createReservationTelAsync: 상담생성 데이터를 찾을 수 없습니다.',
      );
    }

    const newEntity = new ReserveEntity(
      '새로운 전화상담이 등록되었습니다.',
      data.userName,
      '',
      'reserve_tel',
      data.userHP,
      '',
      `${data.category.toString()}${data.subCategory.toString()}`,
    );
    const newReserve = await this.reserveRepo.createAsync(newEntity);
    if (!newReserve) {
      return false;
    }

    await this.sendTelReserveAlarmAsync(data.userName);
    await this.sendConfirmMessageAsync(data.userName, data.userHP);
    await this.sendPushTelAsync(newReserve.uid, data.userName);

    return true;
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
    await this.counselRepo.deleteByUidAsync(reservation.uid);

    return true;
  }

  @Put('checkState')
  @ApiOperation({ summary: '확인 완료여부 수정' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: Boolean,
    description: '해당 확인여부가 수정되었습니다.',
  })
  async updateCheckStateAsync(@Body() data: UpdateReserveCheckStateInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.updateCheckStateAsync: 확인여부 변경 데이터를 찾을 수 없습니다.',
      );
    }

    const reservation = await this.reserveRepo.findBySeqAsync(data.seq);
    if (!reservation) {
      throw new NotFoundException('ReservationsController.updateCheckStateAsync: 해당 상담을 찾을 수 없습니다.');
    }

    reservation.updateCheckState(data.checkState ? '1' : '0');
    await this.reserveRepo.updateAsync(reservation);

    return true;
  }

  @Put('increase/hit')
  @ApiOperation({ summary: '상담글 조회수 올리기' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: Boolean,
    description: '해당 상담글의 조회수가 올라갔습니다.',
  })
  async updateReserveHitAsync(@Body() data: IncreaseReserveHitInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.updateReserveHitAsync: 상담글 조회수 수정 데이터를 찾을 수 없습니다.',
      );
    }

    const reservation = await this.reserveRepo.findBySeqAsync(data.seq);
    if (!reservation) {
      throw new NotFoundException('ReservationsController.updateReserveHitAsync: 해당 상담을 찾을 수 없습니다.');
    }

    reservation.increaseHit();
    await this.reserveRepo.updateAsync(reservation);

    return true;
  }

  /**
   * summary: 온라인상담 신청 시 병원측에 문자알림 전송
   * 평일: 19시 ~ 다음날 8시 까지 브레이크
   * 토요일 13시 ~ 다음날 8시 까지 브레이크
   * 일요일: 전체 브레이크
   */
  private async sendReserveAlarmAsync(userName: string): Promise<void> {
    const lines = await this.telRepo.findByOnlineAsync();
    if (lines.length === 0) {
      return;
    }

    const currentKoreaDate = DayJS().tz('Asia/Seoul');
    const currentKoreaHour = currentKoreaDate.hour();
    const currentKoreaDay = currentKoreaDate.day();
    const dayType = getDayType(currentKoreaDay);

    const needReserve = getNeedReserve(currentKoreaHour, dayType);
    const reserveDate = getReserveDate(currentKoreaHour, dayType);

    for await (const toHP of lines) {
      const msg = `${userName}님께서 온라인상담을 신청하셨습니다.`;
      const remainingCount = await this.smsSvc.sendSMSAsync(
        toHP.tel,
        msg,
        needReserve ? new Date(reserveDate) : undefined,
      );
      if (remainingCount) {
        const newEntity = new SMSSendEntity(
          '온라인상담발송',
          userName,
          toHP.tel,
          process.env.CAFE24_SMS_FROM ?? '',
          msg,
        );
        await this.smsRepo.createAsync(newEntity);
      }
    }
  }

  private async sendTelReserveAlarmAsync(userName: string): Promise<void> {
    const lines = await this.telRepo.findByTelAsync();
    if (lines.length === 0) {
      return;
    }

    const currentKoreaDate = DayJS().tz('Asia/Seoul');
    const currentKoreaHour = currentKoreaDate.hour();
    const currentKoreaDay = currentKoreaDate.day();
    const dayType = getDayType(currentKoreaDay);

    const needReserve = getNeedReserve(currentKoreaHour, dayType);
    const reserveDate = getReserveDate(currentKoreaHour, dayType);

    for await (const toHP of lines) {
      const msg = `${userName}님께서 전화상담을 신청하셨습니다.`;
      const remainingCount = await this.smsSvc.sendSMSAsync(
        toHP.tel,
        msg,
        needReserve ? new Date(reserveDate) : undefined,
      );
      if (remainingCount) {
        const newEntity = new SMSSendEntity('전화상담발송', userName, toHP.tel, process.env.CAFE24_SMS_FROM ?? '', msg);
        await this.smsRepo.createAsync(newEntity);
      }
    }
  }

  private async sendConfirmMessageAsync(userName: string, userHP: string): Promise<void> {
    const msg = `${userName}님의 전화상담이 신청되었습니다. 빠른 연락 드리도록 하겠습니다. 감사합니다`;
    const remainingCount = await this.smsSvc.sendSMSAsync(userHP, msg);
    if (remainingCount) {
      const newEntity = new SMSSendEntity('전화상담확인', userName, userHP, process.env.CAFE24_SMS_FROM ?? '', msg);
      await this.smsRepo.createAsync(newEntity);
    }
  }

  private async sendPushOnlineAsync(uid: string, userName: string): Promise<void> {
    await this.pusherSvc.sendCounselOnlineAsync(uid, userName);

    const newAlert = new AlertEntity(0, userName, uid);
    await this.alertRepo.createAsync(newAlert);
  }

  private async sendPushTelAsync(uid: string, userName: string): Promise<void> {
    await this.pusherSvc.sendCounselTelAsync(uid, userName);

    const newAlert = new AlertEntity(1, userName, uid);
    await this.alertRepo.createAsync(newAlert);
  }
}
