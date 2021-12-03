import {
  BadRequestException,
  Body,
  Controller,
  ForbiddenException,
  HttpStatus,
  NotFoundException,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CheckVerificationHPInput, SendVerificationHPInput } from '../dtosOld';
import { SMSSendEntity, VerificationEntity } from '../entitiesOld';
import { MemberRepositoryOld, SMSSendRepositoryOld, VerificationRepositoryOld } from '../repositoriesOld';
import { Cafe24SMSService } from '../shared/services';

@Controller({
  path: 'Verifications',
  version: '1',
})
@ApiTags('Verifications')
export default class VerificationsController {
  constructor(
    private readonly memberRepo: MemberRepositoryOld,
    private readonly smsRepo: SMSSendRepositoryOld,
    private readonly verifyingRepo: VerificationRepositoryOld,
    private readonly smsSvc: Cafe24SMSService,
  ) {}

  @Post('check/hp')
  @ApiOperation({ summary: 'SMS 로 발송된 인증코드 확인' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    type: Boolean,
    description: '해당 번호로 전송된 인증번호가 존재하지 않습니다.',
  })
  @ApiResponse({ status: HttpStatus.UNAUTHORIZED, type: Boolean, description: '인증번호가 일치하지 않습니다.' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '인증이 완료되었습니다.' })
  async checkVerificationHPAsync(@Body() data: CheckVerificationHPInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.checkVerificationHPAsync: input 데이터를 찾을 수 없습니다.',
      );
    }

    const verification = await this.verifyingRepo.findByHPAsync(data.toHP);
    if (!verification) {
      throw new NotFoundException(
        'NotificationsController.checkVerificationHPAsync: 해당 번호로 전송된 인증번호가 존재하지 않습니다.',
      );
    }
    if (verification.code !== data.code) {
      throw new UnauthorizedException(
        'NotificationsController.checkVerificationHPAsync: 인증번호가 일치하지 않습니다.',
      );
    }

    await this.verifyingRepo.deleteByEntityAsync(verification);

    return true;
  }

  @Post('hp')
  @ApiOperation({ summary: 'SMS 로 인증코드 발송' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 번호로 인증번호가 발송되었습니다.' })
  async sendVerificationHPAsync(@Body() data: SendVerificationHPInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendVerificationHPAsync: input 데이터를 찾을 수 없습니다.',
      );
    }

    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    const smsMessage = `[청맥병원] 인증코드번호는 ${generatedCode} 입니다!`;
    const remainingCount = await this.smsSvc.sendSMSAsync(data.toHP, smsMessage);
    if (remainingCount) {
      await this.smsRepo.createAsync(
        new SMSSendEntity(
          '휴대폰 번호 인증',
          '휴대폰 번호 인증',
          data.toHP,
          process.env.CAFE24_SMS_FROM ?? '',
          smsMessage,
        ),
      );
      await this.createVerificationEntity(data.toHP, generatedCode);
    }

    return true;
  }

  @Post('hp/signUp')
  @ApiOperation({ summary: 'SMS 로 인증코드 발송 (회원가입 전용)' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 번호로 인증번호가 발송되었습니다.' })
  async sendVerificationHPForSignUpAsync(@Body() data: SendVerificationHPInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'NotificationsController.sendVerificationHPAsync: input 데이터를 찾을 수 없습니다.',
      );
    }

    const member = await this.memberRepo.findByHPAsync(data.toHP);
    if (member) {
      throw new ForbiddenException(
        'NotificationsController.sendVerificationHPAsync: 이미 회원가입된 계정의 핸드폰 번호입니다.',
      );
    }

    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    const smsMessage = `[청맥병원] 인증코드번호는 ${generatedCode} 입니다!`;
    const remainingCount = await this.smsSvc.sendSMSAsync(data.toHP, smsMessage);
    if (remainingCount) {
      await this.smsRepo.createAsync(
        new SMSSendEntity(
          '휴대폰 번호 인증',
          '휴대폰 번호 인증',
          data.toHP,
          process.env.CAFE24_SMS_FROM ?? '',
          smsMessage,
        ),
      );
      await this.createVerificationEntity(data.toHP, generatedCode);
    }

    return true;
  }

  private async createVerificationEntity(hp: string, code: string): Promise<void> {
    const existing = await this.verifyingRepo.findByHPAsync(hp);
    if (existing) {
      // 이미 해당번호로 row 추가되어 있을 시, 기존 row 의 code 만 업데이트
      existing.setCode(code);
      await this.verifyingRepo.updateAsync(existing);
    } else {
      // 없을 시 새롭게 생성
      await this.verifyingRepo.createAsync(new VerificationEntity(hp, code));
    }
  }
}
