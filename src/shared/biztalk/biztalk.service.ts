import { AxiosResponse } from 'axios';
import DayJS from 'dayjs';
import { Observable } from 'rxjs';
import { ForbiddenException, HttpService, Injectable, NotFoundException } from '@nestjs/common';
import { getTemplate01Button, getTemplate02Button } from './helpers';
import {
  AlimTalkBatchReqMessage,
  BizAlimTalkBatchInput,
  BizAlimTalkBatchResponse,
  BizAlimTalkInput,
  BizAlimTalkResponse,
  BizResultAllResponse,
  BizTokenInput,
  BizTokenResponse,
} from './interfaces';

@Injectable()
export default class BiztalkService {
  constructor(private readonly httpSvc: HttpService) {}

  getResultAll(token: string): Observable<AxiosResponse<BizResultAllResponse>> {
    return this.httpSvc.get<BizResultAllResponse>('https://www.biztalk-api.com/v2/kko/getResultAll', {
      headers: {
        'bt-token': token,
      },
    });
  }

  getToken(): Observable<AxiosResponse<BizTokenResponse>> {
    if (!process.env.BIZTALK_ID || !process.env.BIZTALK_PASS) {
      throw new NotFoundException('BiztalkService.getToken: Biztalk Keys not found');
    }

    const data: BizTokenInput = { bsid: process.env.BIZTALK_ID, passwd: process.env.BIZTALK_PASS };
    return this.httpSvc.post<BizTokenResponse>('https://www.biztalk-api.com/v2/auth/getToken', data);
  }

  sendKaKaoAlimTalk(
    token: string,
    to: string,
    message: string,
    tmpltCode: '01' | '02',
  ): Observable<AxiosResponse<BizAlimTalkResponse>> {
    if (!process.env.BIZTALK_SEND_KEY) {
      throw new NotFoundException('BiztalkService.sendKaKaoAlimTalk: Biztalk Send Key not found');
    }

    const data: BizAlimTalkInput = {
      msgIdx: `alimTok_${DayJS(new Date()).unix()}`,
      countryCode: '82',
      recipient: to,
      senderKey: process.env.BIZTALK_SEND_KEY,
      message,
      tmpltCode,
      resMethod: 'PUSH',
      attach: { button: tmpltCode === '01' ? [getTemplate01Button()] : [getTemplate02Button()] },
    };
    return this.httpSvc.post<BizAlimTalkResponse>('https://www.biztalk-api.com/v2/kko/sendAlimTalk', data, {
      headers: {
        'bt-token': token,
      },
    });
  }

  sendKaKaoAlimTalkBatch(
    token: string,
    toList: string[],
    message: string,
    tmpltCode: '01' | '02',
  ): Observable<AxiosResponse<BizAlimTalkBatchResponse>> {
    if (!process.env.BIZTALK_SEND_KEY) {
      throw new NotFoundException('BiztalkService.sendKaKaoAlimTalkBatch: Biztalk Send Key not found');
    }
    if (toList.length > 500) {
      throw new ForbiddenException('BiztalkService.sendKaKaoAlimTalkBatch: AlimTalkBatch has 500 limitations');
    }

    const data: BizAlimTalkBatchInput = {
      msgList: toList.map(
        (to) =>
          ({
            msgIdx: `alimTok_${DayJS(new Date()).unix()}`,
            countryCode: '82',
            recipient: to,
            senderKey: process.env.BIZTALK_SEND_KEY,
            message,
            tmpltCode,
            resMethod: 'PUSH',
            attach: { button: tmpltCode === '01' ? [getTemplate01Button()] : [getTemplate02Button()] },
          } as AlimTalkBatchReqMessage),
      ),
    };
    return this.httpSvc.post<BizAlimTalkBatchResponse>('https://www.biztalk-api.com/v2/kko/sendAlimTalkkBatch', data, {
      headers: {
        'bt-token': token,
      },
    });
  }
}
