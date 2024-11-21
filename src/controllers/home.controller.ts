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
import { HomeQuestionRepository } from '@/repositories';
import { toHomeQuestion, toHomeQuestions } from '@/extensions/home.extensions';
import { CreateHomeQuestionInput, HomeQuestionDto, UpdateHomeQuestionInput } from '@/dtos/home.dtos';
import { HomeQuestionEntity } from '@/entities';

@Controller({
  path: 'home',
  version: '2',
})
@ApiTags('Home')
export default class HomeController {
  constructor(private readonly homeQuestionRepo: HomeQuestionRepository) {}

  @Get('questions')
  @ApiOperation({ summary: '홈의 예제 질문을 order 순서대로 가져옵니다' })
  @ApiResponse({ status: HttpStatus.OK, type: [HomeQuestionDto] })
  async getAllHomeQuestionsAsync(): Promise<HomeQuestionDto[]> {
    const questions = await this.homeQuestionRepo.findAllAsync();

    return toHomeQuestions(questions);
  }

  @Post('questions')
  @ApiOperation({ summary: '홈 예제 질문 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: HomeQuestionDto, description: '새로운 질문이 등록되었습니다.' })
  async createCounselAsync(@Body() data: CreateHomeQuestionInput): Promise<HomeQuestionDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.createCounselAsync: 생성 데이터를 찾을 수 없습니다.');
    }

    const newQuestion = await this.homeQuestionRepo.createAsync(
      new HomeQuestionEntity(1, data.link, data.iconUrl, data.titleKO, data.titleEN, data.titleJP),
    );

    return toHomeQuestion(newQuestion);
  }

  @Put('questions')
  @ApiOperation({ summary: '홈 예제 질문 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: HomeQuestionDto, description: '해당 질문이 수정되었습니다.' })
  async updateHomeQuestionAsync(@Body() data: UpdateHomeQuestionInput): Promise<HomeQuestionDto> {
    if (!data) {
      throw new BadRequestException('CounselsController.updateCounselAsync: 수정 데이터를 찾을 수 없습니다.');
    }

    const question = await this.homeQuestionRepo.findByIdAsync(data.id);
    if (!question) {
      throw new NotFoundException('BoardsController.updateCounselAsync: 해당 답변을 찾을 수 없습니다.');
    }

    question.updateInfo(data.order, data.link, data.iconUrl, data.titleKO, data.titleEN, data.titleJP);
    await this.homeQuestionRepo.updateAsync(question);

    return toHomeQuestion(question);
  }

  @Delete('questions/id/:id')
  @ApiOperation({ summary: '홈의 예제 질문 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 질문이 삭제되었습니다.' })
  async deleteHomeQuestionByIdAsync(@Param('id') id: string): Promise<boolean> {
    await this.homeQuestionRepo.deleteByIdAsync(+id);

    return true;
  }
}
