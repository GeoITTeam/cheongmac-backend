import { AxiosResponse } from 'axios';
import { catchError, map, switchMap } from 'rxjs/operators';
import { BadRequestException, Body, Controller, Get, HttpStatus, Post, Query } from '@nestjs/common';
import { ApiQuery, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BiztalkService, Cafe24SMSService } from '../shared/services';
import { BizAlimTalkResponse } from '../shared/biztalk/interfaces';
import {
  PaginatedItemsViewModel,
  SendAlimTalkInput,
  SendSMSInput,
  SendMultipleSMSInput,
  SentSMSPreviewDto,
} from '../dtos';
import { SMSSendEntity } from '../entities';
import { toSentSMSsPreview } from '../extensions';
import { SMSSendRepository } from '../repositories';

@Controller('Notifications')
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(
    private readonly smsRepo: SMSSendRepository,
    private readonly bizSvc: BiztalkService,
    private readonly smsSvc: Cafe24SMSService,
  ) {}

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

  @Post('alimTalk')
  @ApiOperation({ summary: '비즈톡 카카오톡 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  sendAlimTalk(@Body() data: SendAlimTalkInput): string {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkSAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    this.bizSvc.getToken().pipe(
      switchMap((resToken) => {
        if (resToken.data.token) {
          return this.bizSvc.sendKaKaoAlimTalk(resToken.data.token, data.to, data.message, data.templateCode);
        }

        return resToken.data.responseCode;
      }),
      catchError((err) => {
        throw new Error('NotificationsController.sendAlimTalk: 알 수 없는 오류가 발생했습니다.');
      }),
    );

    return 'OK';
  }

  @Post('sms')
  @ApiOperation({ summary: 'Cafe 24 SMS 보내기' })
  @ApiResponse({ status: HttpStatus.OK, type: Number, description: 'SMS 가 성공적으로 발송되었습니다.' })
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
  @ApiResponse({ status: HttpStatus.OK, type: Number, description: 'SMS 가 성공적으로 발송되었습니다.' })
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
