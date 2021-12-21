import { BadRequestException, Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateLogEntranceInput, CreateLogEntrancePowerLinkInput, CreateLogRecommendationInput } from '../dtosOld';
import { EntrancePowerEntity } from '../entitiesLog';
import { LogEntranceEntity, LogRecommendationEntity } from '../entitiesOld';
import { EntrancePowerRepository } from '../repositoriesLog';
import { LogEntranceRepositoryOld, LogRecommendationRepositoryOld } from '../repositoriesOld';
import { IPLoopUpService } from '../shared/services';

@Controller({
  path: 'Analytics',
  version: '1',
})
@ApiTags('Analytics')
export default class AnalyticsController {
  constructor(
    private readonly lookUpSvc: IPLoopUpService,
    private readonly entranceRepo: LogEntranceRepositoryOld,
    private readonly entrancePoRepo: EntrancePowerRepository,
    private readonly recomRepo: LogRecommendationRepositoryOld,
  ) {}

  @Post('entrance')
  @ApiOperation({ summary: '페이지 입장 로그 생성' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 로그가 생성 되었습니다.' })
  async createEntranceAsync(@Body() data: CreateLogEntranceInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'AnalyticsController.createEntranceAsync: 페이지 입장 로그 생성데이터를 찾을 수 없습니다.',
      );
    }
    const lookUp = await this.lookUpSvc.getLoopUpInfoAsync(data.userIp);
    const newEntity = new LogEntranceEntity(
      data.userIp,
      lookUp?.geoLocation.r1,
      `${lookUp?.geoLocation.r2} ${lookUp?.geoLocation.r3}`,
      lookUp?.geoLocation.lat.toString(),
      lookUp?.geoLocation.long.toString(),
      '',
      lookUp?.geoLocation.net,
      data.platform,
    );

    await this.entranceRepo.createAsync(newEntity);

    return true;
  }

  @Post('entrance/powerLink')
  @ApiOperation({ summary: '페이지 입장 로그 생성 (파워링크 전용)' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 로그가 생성 되었습니다.' })
  async createEntrancePowerAsync(@Body() data: CreateLogEntrancePowerLinkInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'AnalyticsController.createEntranceAsync: 페이지 입장 로그 생성데이터를 찾을 수 없습니다.',
      );
    }
    const lookUp = await this.lookUpSvc.getLoopUpInfoAsync(data.userIp);
    const newEntity = new EntrancePowerEntity(
      data.userIp,
      data.keyword,
      lookUp?.geoLocation.r1,
      `${lookUp?.geoLocation.r2} ${lookUp?.geoLocation.r3}`,
      lookUp?.geoLocation.lat.toString(),
      lookUp?.geoLocation.long.toString(),
      lookUp?.geoLocation.net,
      data.platform,
    );

    await this.entrancePoRepo.createAsync(newEntity);

    return true;
  }

  @Post('recommendation')
  @ApiOperation({ summary: '나에게 맞는 의료진 선택사항 로그 생성' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 로그가 생성 되었습니다.' })
  async createRecommendationAsync(@Body() data: CreateLogRecommendationInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'AnalyticsController.createEntranceAsync: 페이지 입장 로그 생성데이터를 찾을 수 없습니다.',
      );
    }

    const newEntity = new LogRecommendationEntity(data.answer1, data.answer2, data.answer3, data.answer4, data.answer5);

    await this.recomRepo.createAsync(newEntity);

    return true;
  }
}
