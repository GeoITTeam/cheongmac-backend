import axios from 'axios';
import { Injectable } from '@nestjs/common';

interface MelissaResultType {
  City: string; // 동 (에; 부전동)
  State: string; // 시 (예; 부산광역시)
  Latitude: string;
  Longitude: string;
  Domain: string; // 제공사 (에; SK Broadband)
  ConnectionType: string; // (예; wifi)
}

@Injectable()
export default class IPLoopUpService {
  async getLoopUpInfoAsync(ip: string): Promise<MelissaResultType | undefined> {
    try {
      const res = await axios.get<MelissaResultType>(
        `https://www.melissa.com/v2/lookups/iplocation/ip/?ip=${ip}&site=&fmt=json&id=`,
      );

      return res.data;
    } catch (e) {
      // TODO: Something
    }

    return undefined;
  }
}
