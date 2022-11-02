import { Injectable, InternalServerErrorException, NotAcceptableException } from '@nestjs/common';
import { NotificationSMSEntity } from '../entitiesLog';
import { NotificationSMSRepository } from '../repositoriesLog';
import { Cafe24SMSService } from '../shared/services';

export interface RecieverData {
  receiver: string;
  phoneNumber: string;
}

@Injectable()
export class SMSService {
  constructor(private readonly smsRepo: NotificationSMSRepository, private readonly smsSvc: Cafe24SMSService) {}

  async sendSMSAsync(
    receiver: string,
    to: string,
    message: string,
    reservationDate?: Date,
    type: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0,
  ): Promise<number> {
    try {
      const result = await this.smsSvc.sendSMSAsync(to, message, reservationDate);
      if (result) {
        const newEntity = new NotificationSMSEntity(
          receiver,
          process.env.CAFE24_SMS_FROM ?? '',
          to,
          message,
          reservationDate,
          type,
        );
        await this.smsRepo.createAsync(newEntity);
      }

      return result;
    } catch (e) {
      // @ts-ignore
      throw new InternalServerErrorException(e?.toString());
    }
  }

  async sendMultipleSMSAsync(
    recievers: RecieverData[],
    message: string,
    reservationDate?: Date,
    type: 0 | 1 | 2 | 3 | 4 | 5 = 0,
  ): Promise<number> {
    let totalRemainingCount = -1;
    for await (const receiver of recievers) {
      const remainingCount = await this.sendSMSAsync(
        receiver.receiver,
        receiver.phoneNumber,
        message,
        reservationDate,
        type,
      );

      if (remainingCount < 1) {
        throw new NotAcceptableException(
          // eslint-disable-next-line max-len
          `SMSService.sendMultipleSMSAsync: 잔여량 부족으로 ${receiver.receiver}/${receiver.phoneNumber} 에게 SMS 발송할 수 없습니다.`,
        );
      }

      totalRemainingCount = remainingCount;
    }

    return totalRemainingCount;
  }
}
