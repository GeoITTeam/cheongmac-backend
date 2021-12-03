import DayJS from 'dayjs';
import fs from 'fs';
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotAcceptableException,
  NotFoundException,
  Post,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiQuery, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  DeleteSentAlimTalkInput,
  DeleteSentSMSInput,
  PaginatedItemsViewModel,
  SentAlimTalkPreviewDto,
  SendAlimTalk01Input,
  SendAlimTalk02Input,
  SendAlimTalk004Input,
  SendAlimTalk005Input,
  SendAlimTalk07Input,
  SendAlimTalk08Input,
  SendAlimTalk09Input,
  SendSMSInput,
  SendMultipleSMSInput,
  SentSMSPreviewDto,
} from '../dtosOld';
import { BizTalkAlimTalkEntity, SMSSendEntity } from '../entitiesOld';
import { toSentAlimTalksPreview, toSentSMSsPreview } from '../extensionsOld';
import { BizTalkAlimTalkRepositoryOld, SMSSendRepositoryOld } from '../repositoriesOld';
import { BiztalkService, Cafe24SMSService } from '../shared/services';
import { getTemplateByCode } from '../shared/biztalk/helpers';

@Controller({
  path: 'Notifications',
  version: '1',
})
@ApiTags('Notifications')
export default class NotificationsController {
  constructor(
    private readonly alimRepo: BizTalkAlimTalkRepositoryOld,
    private readonly smsRepo: SMSSendRepositoryOld,
    private readonly bizSvc: BiztalkService,
    private readonly smsSvc: Cafe24SMSService,
  ) {}

  @Get('sms')
  @ApiOperation({ summary: '모든 발송된 SMS 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [SentSMSPreviewDto] })
  async getAllSMSsAsync(): Promise<SentSMSPreviewDto[]> {
    const smses = await this.smsRepo.findAllAsync();
    return toSentSMSsPreview(smses);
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
    const [data, totalItems] = await this.alimRepo.findByDescAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toSentAlimTalksPreview(data));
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
    const [data, totalItems] = await this.smsRepo.findByDescAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toSentSMSsPreview(data));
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const date = DayJS(data.reserveDate).format('MMDDHH:mm');
    const templateStr = fs.readFileSync('client/biz_template01.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{월}', `${date.substring(0, 2)}월`)
      .replace('#{일}', `${date.substring(2, 4)}일`)
      .replace('#{시간}', ` ${date.substring(4)} `);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '01');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('01', message, getTemplateByCode('01').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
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

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '02');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('02', message, getTemplateByCode('02').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template004.txt', { encoding: 'utf-8' });
    const message = templateStr.replace('#{환자명}', data.patientName).replace('#{진료내용}', data.treatment);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '004');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('004', message, getTemplateByCode('004').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template005.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{생년월일}', ` ${DayJS(data.birthDate).format('YYYY-MM-DD')}`)
      .replace('#{진료내용}', data.treatment);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '005');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('005', message, getTemplateByCode('005').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template07.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{생년월일}', ` ${DayJS(data.birthDate).format('YYYY-MM-DD')}`)
      .replace('#{진료내용}', data.treatment)
      .replace('#{관계}', data.relation);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '07');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('07', message, getTemplateByCode('07').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template08.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자명}', data.patientName)
      .replace('#{진료내용}', data.treatment)
      .replace('#{관계}', data.relation);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '08');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('08', message, getTemplateByCode('08').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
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

    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const templateStr = fs.readFileSync('client/biz_template09.txt', { encoding: 'utf-8' });
    const message = templateStr
      .replace('#{환자성함}', data.patientName)
      .replace('#{질환명}', data.treatment)
      .replace('#{관계}', data.relation);

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, data.to, message, '09');
    if (resAlim.responseCode === '1000') {
      const newEntity = new BizTalkAlimTalkEntity('09', message, getTemplateByCode('09').type, data.to);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
  }

  @Post('sms')
  @ApiOperation({ summary: 'Cafe 24 SMS 보내기' })
  @ApiResponse({ status: HttpStatus.OK, type: Number, description: 'SMS 가 성공적으로 발송되었습니다.' })
  async sendSMSAsync(@Body() data: SendSMSInput): Promise<number> {
    if (!data) {
      throw new BadRequestException('NotificationsController.sendSMSAsync: SMS 전송 데이터를 찾을 수 없습니다.');
    }

    const remainingCount = await this.smsSvc.sendSMSAsync(data.toHP, data.msg, data.reserveDate);
    if (remainingCount) {
      const newEntity = new SMSSendEntity(
        data.fromName,
        data.toName,
        data.toHP,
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
    for await (const receiver of data.toData) {
      const remainingCount = await this.smsSvc.sendSMSAsync(receiver.toHP, data.msg, data.reserveDate);
      if (remainingCount) {
        if (remainingCount < 1) {
          throw new NotAcceptableException(
            // eslint-disable-next-line max-len
            `NotificationsController.sendMultipleSMSAsync: 잔여량 부족으로 ${receiver.toName}/${receiver.toHP} 에게 SMS 발송할 수 없습니다.`,
          );
        }

        const newEntity = new SMSSendEntity(
          data.fromName,
          receiver.toName,
          receiver.toHP,
          process.env.CAFE24_SMS_FROM ?? '',
          data.msg,
        );
        await this.smsRepo.createAsync(newEntity);

        totalRemainingCount = remainingCount;
      }
    }

    return totalRemainingCount;
  }

  @Delete('alimTalk')
  @ApiOperation({ summary: '발송된 비즈톡 알림톡 정보삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 발송정보가 삭제되었습니다.' })
  async deleteAlimTalkAsync(@Body() data: DeleteSentAlimTalkInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('NotificationsController.deleteAlimTalkAsync: 알림톡 데이터를 찾을 수 없습니다.');
    }

    const sent = await this.alimRepo.findBySeqAsync(data.seq);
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

    const sent = await this.smsRepo.findBySeqAsync(data.seq);
    if (!sent) {
      throw new NotFoundException('NotificationsController.deleteSMSAsync: 해당 발송정보를 찾을 수 없습니다.');
    }

    await this.smsRepo.deleteByEntityAsync(sent);

    return true;
  }
}
