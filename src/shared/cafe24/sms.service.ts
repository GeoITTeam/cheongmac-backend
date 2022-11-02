import { Injectable, InternalServerErrorException, NotAcceptableException, NotFoundException } from '@nestjs/common';
import errorCodes from './errorCodes';
import { MessageConfig, MessageForm } from './interfaces';
import { makeMessageSendData } from './parser';
import { sendAsync } from './request';

@Injectable()
export default class Cafe24SMSService {
  async sendSMSAsync(to: string, msg: string, reserve?: Date, isTest = false): Promise<number> {
    if (!process.env.CAFE24_USER_ID || !process.env.CAFE24_SECURE_KEY || !process.env.CAFE24_SMS_FROM) {
      throw new NotFoundException('Cafe24SMSService.sendSMSAsync: Caf24 Keys not found');
    }

    const form: MessageForm = {
      to,
      msg,
      reserve,
      isTest,
    };
    const msgConfig: MessageConfig = {
      userId: process.env.CAFE24_USER_ID,
      secret: process.env.CAFE24_SECURE_KEY,
      from: process.env.CAFE24_SMS_FROM,
    };
    const { data, messageType } = makeMessageSendData(form, msgConfig);

    const result = await sendAsync(data);
    const results = result.split(','); // ['status', 잔여 카운트]
    const status = results[0];

    if (status !== 'success' && status !== 'reserved' && status !== '-2' && status !== '0') {
      const errorMessage = errorCodes[status] || 'unknown';

      if (status === '-105') {
        throw new NotAcceptableException('Cafe24SMSService.sendSMSAsync: 예약시간 입력이 잘못되었습니다.');
      } else {
        throw new InternalServerErrorException(`code: ${status}, ${errorMessage}`);
      }
    }

    return parseInt(results[1], 10);
  }
}
