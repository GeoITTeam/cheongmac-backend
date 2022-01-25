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
  NotAcceptableException,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags, ApiQuery } from '@nestjs/swagger';
import {
  CreateCounselTelInput,
  CounselTelDetailDto,
  CounselTelPreviewDto,
  DeleteCounselTelInput,
  UpdateCounselTelDoneInput,
} from '../dtos';
import {
  CreateReserveInput,
  DeleteReserveInput,
  IncreaseReserveHitInput,
  PaginatedItemsViewModel,
  ReserveDetailDto,
  ReserveDetailWithCounselDto,
  ReservePreviewDto,
  UpdateReserveCheckStateInput,
} from '../dtosOld';
import { CounselAlertEntity, CounselAttachmentEntity, CounselEntity, CounselTelEntity } from '../entities';
import {
  toCounselDetail,
  toCounselDetailWithAnswer,
  toCounselsPreview,
  toCounselTelDetail,
  toCounselsTelPreview,
} from '../extensions';
import {
  CounselAlertRepository,
  CounselAnswerRepository,
  CounselAttachmentRepository,
  CounselRepository,
  CounselTelRepository,
  TelLineRepository,
} from '../repositories';
import { NotificationSMSRepository } from '../repositoriesLog';
import { RecieverData, SMSService } from '../services';
import { PusherService } from '../shared/services';
import { getDayType, getNeedReserve, getReserveDate } from '../utils';

DayJS.extend(Timezonelugin);
DayJS.extend(UTCPlugin);

@Controller({
  path: 'reservations',
  version: '2',
})
@ApiTags('Reservations')
export default class ReservationsController {
  constructor(
    private readonly answerRepo: CounselAnswerRepository,
    private readonly attachmentRepo: CounselAttachmentRepository,
    private readonly counselRepo: CounselRepository,
    private readonly counselTelRepo: CounselTelRepository,
    private readonly telRepo: TelLineRepository,
    private readonly alertRepo: CounselAlertRepository,
    private readonly smsRepo: NotificationSMSRepository,
    private readonly pusherSvc: PusherService,
    private readonly smsSvc: SMSService,
  ) {}

  @Get('uid/:uid')
  @ApiOperation({ summary: '특정 온라인상담 데이터 불러오기 by uid' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationByUidAsync(@Param('uid') uid: string): Promise<ReserveDetailDto> {
    const counsel = await this.counselRepo.findByIdAsync(+uid, false, true);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.getReservationByUidAsync: 해당 상담을 찾을 수 없습니다.');
    }

    return toCounselDetail(counsel);
  }

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 온라인상담 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationBySeqAsync(@Param('seq') seq: number): Promise<ReserveDetailDto> {
    const counsel = await this.counselRepo.findByIdAsync(seq);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.getReservationByUidAsync: 해당 상담을 찾을 수 없습니다.');
    }

    return toCounselDetail(counsel);
  }

  @Get('tel/id/:id')
  @ApiOperation({ summary: '특정 전화상담 데이터 불러오기 by id' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationTelByIdAsync(@Param('id') id: number): Promise<CounselTelDetailDto> {
    const counsel = await this.counselTelRepo.findByIdAsync(id);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.getReservationTelByIdAsync: 해당 상담을 찾을 수 없습니다.');
    }

    return toCounselTelDetail(counsel);
  }

  @Get('seq/:seq/hashedPass/:password')
  @ApiOperation({ summary: '특정 온라인상담 데이터 불러오기 by seq (비공개)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto })
  async getReservationBySeqAndPassAsync(
    @Param('seq') seq: number,
    @Param('password') password: string,
  ): Promise<ReserveDetailDto> {
    const counsel = await this.counselRepo.findByIdAsync(seq);
    if (!counsel) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqAndPassAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }
    if (counsel.passwordHash !== password) {
      throw new UnauthorizedException(
        'ReservationsController.getReservationBySeqAndPassAsync: 비밀번호가 일치하지 않습니다.',
      );
    }

    return toCounselDetail(counsel);
  }

  @Get('with/counsel/seq/:seq')
  @ApiOperation({ summary: '특정 온라인상담 데이터 불러오기 by seq (답변 포함)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailWithCounselDto })
  async getReservationBySeqWithCounselAsync(@Param('seq') seq: number): Promise<ReserveDetailWithCounselDto> {
    const counsel = await this.counselRepo.findByIdAsync(seq, true, true);
    if (!counsel) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqWithCounselAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }

    return toCounselDetailWithAnswer(counsel);
  }

  @Get('with/counsel/seq/:seq/hashedPass/:password')
  @ApiOperation({ summary: '특정 온라인상담 데이터 불러오기 by seq (답변 포함 - 비공개)' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailWithCounselDto })
  async getReservationBySeqAndPassWithCounselAsync(
    @Param('seq') seq: number,
    @Param('password') password: string,
  ): Promise<ReserveDetailWithCounselDto> {
    const counsel = await this.counselRepo.findByIdAsync(seq, true, true);
    if (!counsel) {
      throw new NotFoundException(
        'ReservationsController.getReservationBySeqAndPassWithCounselAsync: 해당 상담을 찾을 수 없습니다.',
      );
    }
    if (counsel.passwordHash !== password) {
      throw new UnauthorizedException(
        'ReservationsController.getReservationBySeqAndPassWithCounselAsync: 비밀번호가 일치하지 않습니다.',
      );
    }

    return toCounselDetailWithAnswer(counsel);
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
    const [counsels, totalItems] = await this.counselRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('paginated/tel')
  @ApiOperation({ summary: 'Paginated 된 전화상담 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedReservationsTelAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<CounselTelPreviewDto>> {
    const [counsels, totalItems] = await this.counselTelRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsTelPreview(counsels));
  }

  @Get('contains/name/type/:searchType')
  @ApiOperation({ summary: 'userName 컬럼에 query 정보를 포함하고 있는 온라인상담 데이터 불러오기' })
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
    const [counsels, totalItems] = await this.counselRepo.findContainsByUserNameAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('contains/subject/type/:searchType')
  @ApiOperation({ summary: 'title 컬럼에 query 정보를 포함하고 있는 온라인상담 데이터 불러오기' })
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
    const [counsels, totalItems] = await this.counselRepo.findContainsByTitleAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('contains/contents/type/:searchType')
  @ApiOperation({ summary: 'contents 컬럼에 query 정보를 포함하고 있는 온라인상담 데이터 불러오기' })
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
    const [counsels, totalItems] = await this.counselRepo.findContainsByContentsAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );
    // MARK: 온라인상담에 대한 DTO만 사용 (현재 전화상담은 제거됨)
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('contains/both/type/:searchType')
  @ApiOperation({ summary: 'title 컬럼 or contents 컬럼에 query 정보를 포함하고 있는 온라인상담 데이터 불러오기' })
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
    const [counsels, totalItems] = await this.counselRepo.findContainsByTitleAndContentsAndNameAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('contains/both/counsel/type/:searchType')
  @ApiOperation({
    summary: 'title 컬럼 or contents or name 컬럼에 query 정보를 포함하고 있는 데이터 불러오기 (댓글검색 포함)',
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
    const [counsels, totalItems] = await this.counselRepo.findContainsByTitleAndContentsAndNameAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    if (counsels.length < pageSize) {
      // NOTE: 본문에 검색어를 포함하는 아이템을 최우선으로 불러온 후, pageSize 보다 검색된 양이 적을 경우
      // 답변에서 검색어를 포함하는 글을 찾아 비어있는 갯수만큼 리스트를 업데이트
      // 단, removedDuplicatedCounselsUid 를 통해 이미 본문에서 검색된 게시글은 중복되므로 제거한 후 비어있는 갯수만큼 업데이트
      const [answers, totalAnswers] = await this.answerRepo.findContainsByContentsAsync(query);
      const removedDuplicatedCounselsId = answers
        .map((c) => c.counselId)
        .filter((val) => !counsels.map((r) => r.id).includes(val));
      const validCounselIds = removedDuplicatedCounselsId.slice(0, pageSize - counsels.length);
      const [validCounsels, totalValidCounselCount] = await this.counselRepo.findByIdsAsync(validCounselIds);
      const totalCounsels = [...counsels, ...validCounsels];

      return new PaginatedItemsViewModel(
        pageIndex,
        pageSize,
        totalItems + validCounselIds.length,
        toCounselsPreview(totalCounsels),
      );
    }

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsPreview(counsels));
  }

  @Get('tel/contains/charge')
  @ApiOperation({ summary: 'charge 컬럼에 query 정보를 포함하고 있는 잔화상담 데이터 불러오기' })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [CounselTelPreviewDto] })
  async getCounselsTelContainChargeAsync(
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<CounselTelPreviewDto>> {
    const [counsels, totalItems] = await this.counselTelRepo.findContainsByChargeAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsTelPreview(counsels));
  }

  @Get('tel/contains/userName')
  @ApiOperation({ summary: 'userName 컬럼에 query 정보를 포함하고 있는 잔화상담 데이터 불러오기' })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [CounselTelPreviewDto] })
  async getCounselsTelContainUserNameAsync(
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<CounselTelPreviewDto>> {
    const [counsels, totalItems] = await this.counselTelRepo.findContainsByUserNameAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsTelPreview(counsels));
  }

  @Get('tel/contains/userPhoneNumber')
  @ApiOperation({ summary: 'userPhoneNumber 컬럼에 query 정보를 포함하고 있는 잔화상담 데이터 불러오기' })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [CounselTelPreviewDto] })
  async getCounselsTelContainUserNumberAsync(
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<CounselTelPreviewDto>> {
    const [counsels, totalItems] = await this.counselTelRepo.findContainsByUserPhoneNumberAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsTelPreview(counsels));
  }

  @Get('tel/contains/both')
  @ApiOperation({
    summary: 'userName or userPhoneNumber or charge 컬럼에 query 정보를 포함하고 있는 잔화상담 데이터 불러오기',
  })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [CounselTelPreviewDto] })
  async getCounselsTelContainAllAsync(
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<CounselTelPreviewDto>> {
    const [counsels, totalItems] = await this.counselTelRepo.findContainsByNameAndNumberAndChargeAsync(
      query,
      pageIndex * pageSize,
      pageSize,
    );

    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toCounselsTelPreview(counsels));
  }

  @Post('')
  @ApiOperation({ summary: '상담 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveDetailDto, description: '새로운 상담이 등록되었습니다.' })
  @ApiResponse({ status: HttpStatus.NOT_ACCEPTABLE, description: '첨부파일은 최대 3개까지 업로드 가능합니다.' })
  async createReservationAsync(@Body() data: CreateReserveInput): Promise<ReserveDetailDto> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.createReservationAsync: 상담생성 데이터를 찾을 수 없습니다.',
      );
    }

    const newEntity = new CounselEntity(data.userName, data.userHP, data.subject, data.contents, data.password);
    const newCounsel = await this.counselRepo.createAsync(newEntity);

    await this.sendReserveAlarmAsync(data.userName);
    await this.sendPushOnlineAsync(newCounsel.id, data.userName, data.userHP);

    if (data.attachments && data.attachments.length > 0) {
      if (data.attachments.length > 3) {
        throw new NotAcceptableException(
          'ReservationsController.createReservationAsync: 상담생성 데이터를 찾을 수 없습니다.',
        );
      }

      data.attachments.forEach(async (a) => {
        const newAttachmentEntity = new CounselAttachmentEntity(newCounsel.id, a.blobUrl, a.fileName, a.fileSizeBytes);
        await this.attachmentRepo.createAsync(newAttachmentEntity);
      });
    }

    return toCounselDetail(newCounsel);
  }

  @Post('tel')
  @ApiOperation({ summary: '전화상담 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 전화상담이 등록되었습니다.' })
  async createCounselTelAsync(@Body() data: CreateCounselTelInput): Promise<CounselTelDetailDto> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.createCounselTelAsync: 상담생성 데이터를 찾을 수 없습니다.',
      );
    }

    const newEntity = new CounselTelEntity(data.userName, data.userPhoneNumber, data.type);
    const newCounsel = await this.counselTelRepo.createAsync(newEntity);

    // await this.sendConfirmMessageAsync(data.userName, data.userPhoneNumber);
    await this.sendReserveAlarmTelAsync(data.userName);
    await this.sendPushTelAsync(newCounsel.id, data.userName, data.userPhoneNumber);

    return toCounselTelDetail(newCounsel);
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

    const counsel = await this.counselRepo.findByIdAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.deleteReservationAsync: 해당 상담을 찾을 수 없습니다.');
    }

    await this.counselRepo.deleteByEntityAsync(counsel);

    return true;
  }

  @Delete('tel')
  @ApiOperation({ summary: '전화 상담 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 상담이 삭제되었습니다.' })
  async deleteCounselTelAsync(@Body() data: DeleteCounselTelInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.deleteCounselTelAsync: 전화상담 삭제 데이터를 찾을 수 없습니다.',
      );
    }

    const counsel = await this.counselTelRepo.findByIdAsync(data.id);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.deleteCounselTelAsync: 해당 상담을 찾을 수 없습니다.');
    }

    await this.counselTelRepo.deleteByEntityAsync(counsel);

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

    const counsel = await this.counselRepo.findByIdAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.updateCheckStateAsync: 해당 상담을 찾을 수 없습니다.');
    }

    counsel.updateHasAnswer(data.checkState);
    await this.counselRepo.updateAsync(counsel);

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

    const counsel = await this.counselRepo.findByIdAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.updateReserveHitAsync: 해당 상담을 찾을 수 없습니다.');
    }

    counsel.increaseHit();
    await this.counselRepo.updateAsync(counsel);

    return true;
  }

  @Put('tel/done')
  @ApiOperation({ summary: '전화상담 완료 체크' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: Boolean,
    description: '해당 전화상담이 완료상태가 되었습니다.',
  })
  async updateCounselDoneAsync(@Body() data: UpdateCounselTelDoneInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'ReservationsController.updateCounselDoneAsync: 전화상담 완료체크 데이터를 찾을 수 없습니다.',
      );
    }

    const counsel = await this.counselTelRepo.findByIdAsync(data.id);
    if (!counsel) {
      throw new NotFoundException('ReservationsController.updateCounselDoneAsync: 해당 전화상담을 찾을 수 없습니다.');
    }

    counsel.setDone(data.charge);
    await this.counselTelRepo.updateAsync(counsel);

    return true;
  }

  /**
   * summary: 온라인상담 신청 시 병원측에 문자알림 전송
   * 평일: 19시 ~ 다음날 8시 까지 브레이크
   * 토요일 13시 ~ 다음날 8시 까지 브레이크
   * 일요일: 전체 브레이크
   * TODO: Optimize this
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

    await this.smsSvc.sendMultipleSMSAsync(
      lines.map((l) => ({ receiver: l.name, phoneNumber: l.phoneNumber } as RecieverData)),
      `${userName}님께서 온라인상담을 신청하셨습니다.`,
      needReserve ? new Date(reserveDate) : undefined,
      1,
    );
  }

  /**
   * summary: 전화상담 신청 시 병원측에 문자알림 전송
   * 평일: 19시 ~ 다음날 8시 까지 브레이크
   * 토요일 13시 ~ 다음날 8시 까지 브레이크
   * 일요일: 전체 브레이크
   * TODO: Optimize this
   */
  private async sendReserveAlarmTelAsync(userName: string): Promise<void> {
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

    await this.smsSvc.sendMultipleSMSAsync(
      lines.map((l) => ({ receiver: l.name, phoneNumber: l.phoneNumber } as RecieverData)),
      `${userName}님께서 전화상담을 신청하셨습니다.`,
      needReserve ? new Date(reserveDate) : undefined,
      1,
    );
  }

  private async sendConfirmMessageAsync(userName: string, userPhoneNumber: string): Promise<void> {
    await this.smsSvc.sendSMSAsync(
      userName,
      userPhoneNumber,
      `[청맥병원] ${userName}님의 전화상담이 신청되었습니다. 확인 후 연락 드리도록 하겠습니다. 감사합니다`,
      undefined,
      6,
    );
  }

  private async sendPushOnlineAsync(counselId: number, userName: string, userPhoneNumber?: string): Promise<void> {
    await this.pusherSvc.sendCounselOnlineAsync(counselId.toString(), userName);

    const newAlert = new CounselAlertEntity(1, userName, counselId, userPhoneNumber);
    await this.alertRepo.createAsync(newAlert);
  }

  private async sendPushTelAsync(counselId: number, userName: string, userPhoneNumber?: string): Promise<void> {
    await this.pusherSvc.sendCounselTelAsync(counselId.toString(), userName);

    const newAlert = new CounselAlertEntity(2, userName, counselId, userPhoneNumber);
    await this.alertRepo.createAsync(newAlert);
  }
}
