import Axios from 'axios';
import DayJS from 'dayjs';
import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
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
  async getResultAllAsync(token: string): Promise<BizResultAllResponse> {
    const res = await Axios.get<BizResultAllResponse>('https://www.biztalk-api.com/v2/kko/getResultAll', {
      headers: {
        'bt-token': token,
      },
    });

    return res.data;
  }

  async getTokenAsync(): Promise<BizTokenResponse> {
    if (!process.env.BIZTALK_ID || !process.env.BIZTALK_PASS) {
      throw new NotFoundException('BiztalkService.getToken: Biztalk Keys not found');
    }

    const data: BizTokenInput = { bsid: process.env.BIZTALK_ID, passwd: process.env.BIZTALK_PASS };
    const res = await Axios.post<BizTokenResponse>('https://www.biztalk-api.com/v2/auth/getToken', data);
    return res.data;
  }

  async sendKaKaoAlimTalkAsync(
    token: string,
    to: string,
    message: string,
    tmpltCode: '01' | '02',
  ): Promise<BizAlimTalkResponse> {
    if (!process.env.BIZTALK_SEND_KEY) {
      throw new NotFoundException('BiztalkService.sendKaKaoAlimTalk: Biztalk Send Key not found');
    }

    const data: BizAlimTalkInput = {
      msgIdx: `alimTok_${DayJS(new Date()).valueOf()}`,
      countryCode: '82',
      recipient: to,
      senderKey: process.env.BIZTALK_SEND_KEY,
      message,
      tmpltCode,
      resMethod: 'PUSH',
      attach: { button: tmpltCode === '01' ? [getTemplate01Button()] : [getTemplate02Button()] },
    };
    const res = await Axios.post<BizAlimTalkResponse>('https://www.biztalk-api.com/v2/kko/sendAlimTalk', data, {
      headers: {
        'bt-token': token,
      },
    });

    return res.data;
  }

  async sendKaKaoAlimTalkBatchAsync(
    token: string,
    toList: string[],
    message: string,
    tmpltCode: '01' | '02',
  ): Promise<BizAlimTalkBatchResponse> {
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
    const res = await Axios.post<BizAlimTalkBatchResponse>(
      'https://www.biztalk-api.com/v2/kko/sendAlimTalkkBatch',
      data,
      {
        headers: {
          'bt-token': token,
        },
      },
    );

    return res.data;
  }
}
