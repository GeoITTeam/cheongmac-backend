import { Injectable, UnauthorizedException } from '@nestjs/common';
import { NotificationAlimtalkEntity } from '../entitiesLog';
import { NotificationAlimtalkRepository } from '../repositoriesLog';
import { BiztalkService } from '../shared/services';

@Injectable()
export class BiztalkCoreService {
  constructor(private readonly alimRepo: NotificationAlimtalkRepository, private readonly bizSvc: BiztalkService) {}

  async sendAlimtalkAsync(
    code: '01' | '02' | '004' | '005' | '07' | '08' | '09' | '10',
    to: string,
    message: string,
  ): Promise<string> {
    const resToken = await this.bizSvc.getTokenAsync();
    if (!resToken.token) {
      throw new UnauthorizedException(
        'NotificationsController.sendAlimTalkAsync: 토큰을 생성하던 중 문제가 발생했습니다.',
      );
    }

    const resAlim = await this.bizSvc.sendKaKaoAlimTalkAsync(resToken.token, to, message, code);
    if (resAlim.responseCode === '1000') {
      const newEntity = new NotificationAlimtalkEntity(code, to, message);
      await this.alimRepo.createAsync(newEntity);
    }

    return resAlim.responseCode;
  }
}
