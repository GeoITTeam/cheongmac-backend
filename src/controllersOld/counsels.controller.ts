import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateReserveCounselInput,
  DeleteReserveCounselInput,
  ReserveCounselPreviewDto,
  UpdateReserveCounselInput,
} from '../dtosOld';
import { ReserveCounselEntity } from '../entitiesOld';
import { toReserveCounselPreview, toReserveCounselsPreview } from '../extensionsOld';
import { MemberRepositoryOld, ReserveCounselRepositoryOld, ReserveRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Counsels',
  version: '1',
})
@ApiTags('Counsels')
export default class CounselsController {
  constructor(
    private readonly counselRepo: ReserveCounselRepositoryOld,
    private readonly memberRepo: MemberRepositoryOld,
    private readonly reserveRepo: ReserveRepositoryOld,
  ) {}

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

  @Post('')
  @ApiOperation({ summary: '상담 답변 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveCounselPreviewDto, description: '새로운 답변이 등록되었습니다.' })
  async createCounselAsync(@Body() data: CreateReserveCounselInput): Promise<ReserveCounselPreviewDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.createCounselAsync: 답변생성 데이터를 찾을 수 없습니다.');
    }

    const reservation = await this.reserveRepo.findByUidAsync(data.uid);
    if (!reservation) {
      throw new NotFoundException('CounselsController.createCounselAsync: 상담 데이터를 찾을 수 없습니다.');
    }
    const admin = await this.memberRepo.findBySeqAsync(data.adminSeq);
    if (!admin) {
      throw new NotFoundException('CounselsController.createCounselAsync: 답변 작성자 데이터를 찾을 수 없습니다.');
    }
    const newEntity = new ReserveCounselEntity(data.uid, data.contents, admin.name);
    const newCounsel = await this.counselRepo.createAsync(newEntity);
    if (newCounsel) {
      reservation.updateCheckState('1');
      await this.reserveRepo.updateAsync(reservation);
    }

    return toReserveCounselPreview(newCounsel);
  }

  @Put('')
  @ApiOperation({ summary: '상담 답변 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveCounselPreviewDto, description: '해당 답변이 수정되었습니다.' })
  async updateCounselAsync(@Body() data: UpdateReserveCounselInput): Promise<ReserveCounselPreviewDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.updateCounselAsync: 답변수정 데이터를 찾을 수 없습니다.');
    }

    const counsel = await this.counselRepo.findBySeqAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('BoardsController.updateCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }

    counsel.setContents(data.contents);
    await this.counselRepo.updateAsync(counsel);

    return toReserveCounselPreview(counsel);
  }

  @Delete('')
  @ApiOperation({ summary: '온라인 상담 답변 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 답변이 삭제되었습니다.' })
  async deleteCounselAsync(@Body() data: DeleteReserveCounselInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('CounselsController.deleteReservationAsync: 답변 삭제 데이터를 찾을 수 없습니다.');
    }

    const counsel = await this.counselRepo.findBySeqAsync(data.seq);
    if (!counsel) {
      throw new NotFoundException('CounselsController.deleteCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }
    const currentCounsels = await this.counselRepo.findMulitpleByUidAsync(counsel.uid);
    if (currentCounsels.length < 2) {
      const reservation = await this.reserveRepo.findByUidAsync(counsel.uid);
      if (!reservation) {
        throw new NotFoundException('CounselsController.createCounselAsync: 상담 데이터를 찾을 수 없습니다.');
      }
      reservation.updateCheckState('0');
      await this.reserveRepo.updateAsync(reservation);
    }

    await this.counselRepo.deleteByEntityAsync(counsel);

    return true;
  }
}
