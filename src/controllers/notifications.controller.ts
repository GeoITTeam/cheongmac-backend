import lodash from 'lodash';
import { BadRequestException, Body, Controller, Get, HttpStatus, Post, Query } from '@nestjs/common';
import { ApiQuery, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Cafe24SMSService } from '../shared/services';
import { PaginatedItemsViewModel, SendSMSInput, SendMultipleSMSInput, SentSMSPreviewDto } from '../dtos';
import { SMSSendEntity } from '../entities';
import { toSentSMSsPreview } from '../extensions';
import { SMSSendRepository } from '../repositories';

@Controller('Notifications')
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(private readonly smsRepo: SMSSendRepository, private readonly smsSvc: Cafe24SMSService) {}

  @Get('sms')
  @ApiOperation({ summary: '모든 발송된 SMS 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [SentSMSPreviewDto] })
  async getAllSMSsAsync(): Promise<SentSMSPreviewDto[]> {
    const smses = await this.smsRepo.getAllAsync();
    return toSentSMSsPreview(smses);
  }

  @Get('pagination')
  @ApiOperation({ summary: 'Pagination 형태의 발송된 SMS 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedSMSAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<SentSMSPreviewDto>> {
    const [data, totalItems] = await this.smsRepo.findByDescAsync(pageIndex, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toSentSMSsPreview(data));
  }

  @Post('sms')
  @ApiOperation({ summary: 'Cafe 24 SMS 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendSMSAsync(@Body() data: SendSMSInput): Promise<number> {
    if (!data) {
      throw new BadRequestException('NotificationsController.sendSMSAsync: SMS 전송 데이터를 찾을 수 없습니다.');
    }

    const remainingCount = await this.smsSvc.sendSMSAsync(data.to, data.msg);
    if (remainingCount) {
      const newEntity = new SMSSendEntity(
        data.senderUsername,
        data.receiverUsername,
        data.to,
        process.env.CAFE24_SMS_FROM ?? '',
        data.msg,
      );
      await this.smsRepo.createAsync(newEntity);
    }

    return remainingCount;
  }

  @Post('sms/multiple')
  @ApiOperation({ summary: 'Cafe 24 SMS 다중 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendMultipleSMSAsync(@Body() data: SendMultipleSMSInput): Promise<number> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendMultipleSMSAsync: SMS 전송 데이터를 찾을 수 없습니다.',
      );
    }

    let totalRemainingCount = -1;
    for await (const receiver of data.receiverData) {
      const remainingCount = await this.smsSvc.sendSMSAsync(receiver.to, data.msg);
      if (remainingCount) {
        const newEntity = new SMSSendEntity(
          data.senderUsername,
          receiver.receiverUsername,
          receiver.to,
          process.env.CAFE24_SMS_FROM ?? '',
          data.msg,
        );
        await this.smsRepo.createAsync(newEntity);

        totalRemainingCount = remainingCount;
      }
    }

    return totalRemainingCount;
  }
}
