import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SentSMSPreviewDto } from '../dtos';
import { toSentSMSsPreview } from '../extensions';
import { SMSSendRepository } from '../repositories';

@Controller('Notifications')
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(private readonly smsRepo: SMSSendRepository) {}

  @Get('sms')
  @ApiOperation({ summary: '모든 발송된 SMS 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [SentSMSPreviewDto] })
  async getAllSMSsAsync(): Promise<SentSMSPreviewDto[]> {
    const smses = await this.smsRepo.getAllAsync();
    return toSentSMSsPreview(smses);
  }
}
