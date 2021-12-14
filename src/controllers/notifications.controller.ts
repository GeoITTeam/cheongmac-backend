import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Post,
  Query,
} from '@nestjs/common';
import { ApiQuery, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  DeleteSentSMSInput,
  PaginatedItemsViewModel,
  SendSMSInput,
  SendMultipleSMSInput,
  SentSMSPreviewDto,
} from '../dtosOld';
import { toSMSsPreview } from '../extensionsLog';
import { NotificationSMSRepository } from '../repositoriesLog';
import { RecieverData, SMSService } from '../services';

@Controller({
  path: 'notifications',
  version: '2',
})
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(private readonly smsRepo: NotificationSMSRepository, private readonly smsSvc: SMSService) {}

  @Get('sms')
  @ApiOperation({ summary: '모든 발송된 SMS 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [SentSMSPreviewDto] })
  async getAllSMSsAsync(): Promise<SentSMSPreviewDto[]> {
    const smses = await this.smsRepo.findAllAsync();
    return toSMSsPreview(smses);
  }

  @Get('sms/pagination')
  @ApiOperation({ summary: 'Pagination 형태의 발송된 SMS 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedSMSAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<SentSMSPreviewDto>> {
    const [data, totalItems] = await this.smsRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toSMSsPreview(data));
  }

  @Post('sms')
  @ApiOperation({ summary: 'Cafe 24 SMS 보내기' })
  @ApiResponse({ status: HttpStatus.OK, type: Number, description: 'SMS 가 성공적으로 발송되었습니다.' })
  async sendSMSAsync(@Body() data: SendSMSInput): Promise<number> {
    if (!data) {
      throw new BadRequestException('NotificationsController.sendSMSAsync: SMS 전송 데이터를 찾을 수 없습니다.');
    }

    return await this.smsSvc.sendSMSAsync(data.toName, data.toHP, data.msg, data.reserveDate);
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

    return await this.smsSvc.sendMultipleSMSAsync(
      data.toData.map((d) => ({ receiver: d.toName, phoneNumber: d.toHP } as RecieverData)),
      data.msg,
      data.reserveDate,
    );
  }

  @Delete('sms')
  @ApiOperation({ summary: '발송된 SMS 정보삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 발송정보가 삭제되었습니다.' })
  async deleteSMSAsync(@Body() data: DeleteSentSMSInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('NotificationsController.deleteSMSAsync: SMS삭제 데이터를 찾을 수 없습니다.');
    }

    const sent = await this.smsRepo.findByIdAsync(data.seq);
    if (!sent) {
      throw new NotFoundException('NotificationsController.deleteSMSAsync: 해당 발송정보를 찾을 수 없습니다.');
    }

    await this.smsRepo.deleteByEntityAsync(sent);

    return true;
  }
}
