import axios from 'axios';
import { Injectable } from '@nestjs/common';
import { makeSignature } from '../../utils';

export interface MelissaRecord {
  City: string; // 동 (에; 부전동)
  Region: string; // 시 (예; 부산광역시)
  Latitude: string;
  Longitude: string;
  DomainName: string; // 제공사 (에; SK Broadband)
  ConnectionType: string; // (예; wifi)
}

export interface MelissaResultType {
  Version: string;
  Records: MelissaRecord[];
}

export interface NaverGeoLocation {
  contry: string; // 국가코드
  code: string; // 행정구역 코드
  r1: string; // 도, 광역시, 주
  r2: string; // 시, 군, 구
  r3: string; // 동, 면, 읍
  lat: number;
  long: number;
  net: string; // 통신사 이름
}

export interface NaverGeoResultType {
  requestId: string; // API 요청 ID
  returnCode: string; // 정상 = 0, 나머지 코드는 오류
  geoLocation: NaverGeoLocation;
}

@Injectable()
export default class IPLoopUpService {
  async getLoopUpInfoAsync(ip: string): Promise<NaverGeoResultType | undefined> {
    const baseUrl = 'https://geolocation.apigw.ntruss.com';
    const url = `/geolocation/v2/geoLocation?responseFormatType=json&ext=t&ip=${ip}`;
    const timestamp = Date.now().toString();
    const accessKey = '1ryRX7bTQAqL3ExVBcbT';
    const secretKey = 'q94KawFuBkmcdxle0L2pdcAFKXkHUGLm89QGB3Q3';

    try {
      const res = await axios.get<NaverGeoResultType>(`${baseUrl}${url}`, {
        headers: {
          'x-ncp-apigw-timestamp': timestamp,
          'x-ncp-iam-access-key': accessKey,
          'x-ncp-apigw-signature-v2': makeSignature('GET', url, timestamp, accessKey, secretKey),
        },
      });

      return res.data;
    } catch (e) {
      // TODO: Something
    }

    return undefined;
  }

  async getLoopUpMelissaAsync(ip: string): Promise<MelissaRecord | undefined> {
    try {
      const res = await axios.get<MelissaResultType>(
        // eslint-disable-next-line max-len
        `https://globalip.melissadata.net/v4/web/iplocation/doiplocation?id=PZfAIunCFB6Ub2toAUl8eE**nSAcwXpxhQ0PC2lXxuDAZ-**&ip=${ip}`,
      );

      return res.data.Records[0];
    } catch (e) {
      // TODO: Something
    }

    return undefined;
  }
}
