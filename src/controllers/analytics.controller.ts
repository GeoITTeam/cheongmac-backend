import { BadRequestException, Body, Controller, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateLogEntranceInput } from '../dtos';
import { LogEntranceEntity } from '../entities';
import { LogEntranceRepository } from '../repositories';

@Controller('Analytics')
@ApiTags('Analytics')
export default class AnalyticsController {
  constructor(private readonly entranceRepo: LogEntranceRepository) {}

  @Post('entrance')
  @ApiOperation({ summary: '페이지 입장 로그 생성' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '새로운 로그가 생성 되었습니다.' })
  async createEntranceAsync(@Body() data: CreateLogEntranceInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'AnalyticsController.createEntranceAsync: 페이지 입장 로그 생성데이터를 찾을 수 없습니다.',
      );
    }

    const newEntity = new LogEntranceEntity(data.keyword, data.userIp, data.countryCode);

    await this.entranceRepo.createAsync(newEntity);

    return true;
  }
}
