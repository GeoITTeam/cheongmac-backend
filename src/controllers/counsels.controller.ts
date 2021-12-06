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
import { CounselAnswerEntity } from '../entities';
import { toCounselAnswerDetail, toCounselAnswersPreview } from '../extensions';
import { CounselAnswerRepository, CounselRepository, UserRepository } from '../repositories';

@Controller({
  path: 'counsels',
  version: '2',
})
@ApiTags('Counsels')
export default class CounselsController {
  constructor(
    private readonly answerRepo: CounselAnswerRepository,
    private readonly counselRepo: CounselRepository,
    private readonly userRepo: UserRepository,
  ) {}

  @Get('uid/:uid')
  @ApiOperation({ summary: '특정 상담의 답변 데이터 불러오기 by uid' })
  @ApiResponse({ status: HttpStatus.OK, type: [ReserveCounselPreviewDto] })
  async getCounselsByUidAsync(@Param('uid') uid: string): Promise<ReserveCounselPreviewDto[]> {
    const answers = await this.answerRepo.findMulitpleByCounselIdAsync(+uid);

    return toCounselAnswersPreview(answers);
  }

  @Post('')
  @ApiOperation({ summary: '상담 답변 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveCounselPreviewDto, description: '새로운 답변이 등록되었습니다.' })
  async createCounselAsync(@Body() data: CreateReserveCounselInput): Promise<ReserveCounselPreviewDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.createCounselAsync: 답변생성 데이터를 찾을 수 없습니다.');
    }

    const counsel = await this.counselRepo.findByIdAsync(+data.uid);
    if (!counsel) {
      throw new NotFoundException('CounselsController.createCounselAsync: 상담 데이터를 찾을 수 없습니다.');
    }
    const newEntity = new CounselAnswerEntity(counsel.id, data.contents);

    const newAnswer = await this.answerRepo.createAsync(newEntity);
    if (newAnswer) {
      counsel.updateHasAnswer(true);
      await this.counselRepo.updateAsync(counsel);
    }

    return toCounselAnswerDetail(newAnswer);
  }

  @Put('')
  @ApiOperation({ summary: '상담 답변 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: ReserveCounselPreviewDto, description: '해당 답변이 수정되었습니다.' })
  async updateCounselAsync(@Body() data: UpdateReserveCounselInput): Promise<ReserveCounselPreviewDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.updateCounselAsync: 답변수정 데이터를 찾을 수 없습니다.');
    }

    const answer = await this.answerRepo.findByIdAsync(data.seq);
    if (!answer) {
      throw new NotFoundException('BoardsController.updateCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }

    answer.setContents(data.contents);
    await this.answerRepo.updateAsync(answer);

    return toCounselAnswerDetail(answer);
  }

  @Delete('')
  @ApiOperation({ summary: '온라인 상담 답변 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 답변이 삭제되었습니다.' })
  async deleteCounselAsync(@Body() data: DeleteReserveCounselInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('CounselsController.deleteReservationAsync: 답변 삭제 데이터를 찾을 수 없습니다.');
    }

    const answer = await this.answerRepo.findByIdAsync(data.seq);
    if (!answer) {
      throw new NotFoundException('CounselsController.deleteCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }
    // NOTE: 삭제 전 총 답변의 갯수가 1개 이하이면,
    // 삭제 시 답변이 없어지기 때문에 hasAnswer 값을 false 로 수정
    const currentAllAnswers = await this.answerRepo.findMulitpleByCounselIdAsync(answer.counselId);
    if (currentAllAnswers.length < 2) {
      const counsel = await this.counselRepo.findByIdAsync(answer.counselId);
      if (!counsel) {
        throw new NotFoundException('CounselsController.createCounselAsync: 상담 데이터를 찾을 수 없습니다.');
      }
      counsel.updateHasAnswer(false);
      await this.counselRepo.updateAsync(counsel);
    }

    await this.answerRepo.deleteByEntityAsync(answer);

    return true;
  }
}
