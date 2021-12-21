import DayJS from 'dayjs';
import fs from 'fs';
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
  DeleteSentAlimTalkInput,
  DeleteSentSMSInput,
  PaginatedItemsViewModel,
  SendAlimTalk01Input,
  SendAlimTalk02Input,
  SendAlimTalk004Input,
  SendAlimTalk005Input,
  SendAlimTalk07Input,
  SendAlimTalk08Input,
  SendAlimTalk09Input,
  SendAlimTalk10Input,
  SentAlimTalkPreviewDto,
  SendSMSInput,
  SendMultipleSMSInput,
  SentSMSPreviewDto,
} from '../dtosOld';
import { toAlimTalksPreview, toSMSsPreview } from '../extensionsLog';
import { NotificationAlimtalkRepository, NotificationSMSRepository } from '../repositoriesLog';
import { BiztalkCoreService, RecieverData, SMSService } from '../services';

@Controller({
  path: 'notifications',
  version: '2',
})
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(
    private readonly alimRepo: NotificationAlimtalkRepository,
    private readonly smsRepo: NotificationSMSRepository,
    private readonly bizSvc: BiztalkCoreService,
    private readonly smsSvc: SMSService,
  ) {}

  @Get('sms')
  @ApiOperation({ summary: '모든 발송된 SMS 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [SentSMSPreviewDto] })
  async getAllSMSsAsync(): Promise<SentSMSPreviewDto[]> {
    const smses = await this.smsRepo.findAllAsync();
    return toSMSsPreview(smses);
  }

  @Get('alimTalk/pagination')
  @ApiOperation({ summary: 'Pagination 형태의 발송된 알림톡 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedAlimTalkAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<SentAlimTalkPreviewDto>> {
    const [data, totalItems] = await this.alimRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toAlimTalksPreview(data));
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

  @Post('alimTalk/01')
  @ApiOperation({ summary: '비즈톡 카카오톡 [예약] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk01Async(@Body() data: SendAlimTalk01Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const date = DayJS(data.reserveDate).format('MMDDHH:mm');
    const templateStr = fs.readFileSync('client/biz_template01.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{월}', `${date.substring(0, 2)}월`)
      .replace('#{일}', `${date.substring(2, 4)}일`)
      .replace('#{시간}', ` ${date.substring(4)} `);

    return await this.bizSvc.sendAlimtalkAsync('01', data.to, message);
  }

  @Post('alimTalk/02')
  @ApiOperation({ summary: '비즈톡 카카오톡 [예약안내] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk02Async(@Body() data: SendAlimTalk02Input): Promise<string> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const date = DayJS(data.reserveDate).format('MMDDHH:mm');
    const templateStr = fs.readFileSync('client/biz_template02.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{월}', `${date.substring(0, 2)}월`)
      .replace('#{일}', `${date.substring(2, 4)}일`)
      .replace('#{시간}', ` ${date.substring(4)}`)
      .replace('#{환자명}', data.patientName)
      .replace('#{환자명}님', `${data.patientName}님`)
      .replace('#{진료내용}', data.treatment);

    return await this.bizSvc.sendAlimtalkAsync('02', data.to, message);
  }

  @Post('alimTalk/004')
  @ApiOperation({ summary: '비즈톡 카카오톡 [부경맘] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk004Async(@Body() data: SendAlimTalk004Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template004.txt', { encoding: 'utf-8' });
    const message = templateStr.replace('#{환자명}', data.patientName).replace('#{진료내용}', data.treatment);

    return await this.bizSvc.sendAlimtalkAsync('004', data.to, message);
  }

  @Post('alimTalk/005')
  @ApiOperation({ summary: '비즈톡 카카오톡 [부경맘 확인] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk005Async(@Body() data: SendAlimTalk005Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template005.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{생년월일}', ` ${DayJS(data.birthDate).format('YYYY-MM-DD')}`)
      .replace('#{진료내용}', data.treatment);

    return await this.bizSvc.sendAlimtalkAsync('005', data.to, message);
  }

  @Post('alimTalk/07')
  @ApiOperation({ summary: '비즈톡 카카오톡 [부경맘 관계 확인] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk07Async(@Body() data: SendAlimTalk07Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template07.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{생년월일}', ` ${DayJS(data.birthDate).format('YYYY-MM-DD')}`)
      .replace('#{진료내용}', data.treatment)
      .replace('#{관계}', data.relation);

    return await this.bizSvc.sendAlimtalkAsync('07', data.to, message);
  }

  @Post('alimTalk/08')
  @ApiOperation({ summary: '비즈톡 카카오톡 [부경맘 관계] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk08Async(@Body() data: SendAlimTalk08Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template08.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{진료내용}', data.treatment)
      .replace('#{관계}', data.relation);

    return await this.bizSvc.sendAlimtalkAsync('08', data.to, message);
  }

  @Post('alimTalk/09')
  @ApiOperation({ summary: '비즈톡 카카오톡 [부산맘 카페 회원] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk09Async(@Body() data: SendAlimTalk09Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template09.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자성함}', data.patientName)
      .replace('#{질환명}', data.treatment)
      .replace('#{관계}', data.relation);

    return await this.bizSvc.sendAlimtalkAsync('09', data.to, message);
  }

  @Post('alimTalk/10')
  @ApiOperation({ summary: '비즈톡 카카오톡 [아이러브부산맘] 알림톡 보내기' })
  @ApiResponse({ status: HttpStatus.OK })
  async sendAlimTalk10Async(@Body() data: SendAlimTalk10Input): Promise<any> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendAlimTalkAsync: 알림톡 전송 데이터를 찾을 수 없습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template10.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자성함}', data.patientName)
      .replace('#{질환명}', data.treatment)
      .replace('#{관계}', data.relation);

    return await this.bizSvc.sendAlimtalkAsync('10', data.to, message);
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

  @Delete('alimTalk')
  @ApiOperation({ summary: '발송된 비즈톡 알림톡 정보삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 발송정보가 삭제되었습니다.' })
  async deleteAlimTalkAsync(@Body() data: DeleteSentAlimTalkInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('NotificationsController.deleteAlimTalkAsync: 알림톡 데이터를 찾을 수 없습니다.');
    }

    const sent = await this.alimRepo.findByIdAsync(data.seq);
    if (!sent) {
      throw new NotFoundException('NotificationsController.deleteAlimTalkAsync: 해당 발송정보를 찾을 수 없습니다.');
    }

    await this.alimRepo.deleteByEntityAsync(sent);

    return true;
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
