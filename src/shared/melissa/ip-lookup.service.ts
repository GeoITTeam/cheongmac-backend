import axios from 'axios';
import { Injectable } from '@nestjs/common';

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

@Injectable()
export default class IPLoopUpService {
  async getLoopUpInfoAsync(ip: string): Promise<MelissaRecord | undefined> {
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
