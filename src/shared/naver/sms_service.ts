import axios from 'axios';
import dayjs from 'dayjs';
import { Injectable } from '@nestjs/common';
import { makeSignature } from '../../utils';
import type { SendSMSDTO, SendSMSRequest } from './dtos';

@Injectable()
export default class NaverSMSService {
  async sendSMSAsync(to: string, msg: string, reserve?: Date): Promise<SendSMSDTO | undefined> {
    const serviceId = 'ncp:sms:kr:263484671237:cheongmac_sms';
    const accessKey = 'XTEhcK9nUIIPIZMcBlIx';
    const secretKey = 'cbc93211bff241249c766e987da5317a';
    const baseUrl = 'https://sens.apigw.ntruss.com';
    const url = `/sms/v2/services/${serviceId}/messages`;
    const timestamp = Date.now().toString();

    try {
      const res = await axios.post<SendSMSDTO>(
        `${baseUrl}${url}`,
        {
          type: msg.length > 90 ? 'LMS' : 'SMS',
          from: process.env.CAFE24_SMS_FROM,
          content: msg,
          messages: [{ to }],
          reserveTime: reserve ? dayjs(reserve).format('yyyy-MM-dd HH:mm') : undefined,
        } as SendSMSRequest,
        {
          headers: {
            'x-ncp-apigw-timestamp': timestamp,
            'x-ncp-iam-access-key': accessKey,
            'x-ncp-apigw-signature-v2': makeSignature('POST', url, timestamp, accessKey, secretKey),
          },
        },
      );

      return res.data;
    } catch (e) {
      // TODO: Something
    }

    return undefined;
  }
}
