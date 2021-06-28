import Pusher, { Response } from 'pusher';
import { Injectable, NotFoundException } from '@nestjs/common';
import { EventTypes } from './interfaces';

@Injectable()
export default class PusherService {
  private readonly pusher;

  constructor() {
    if (
      !process.env.PUSHER_ID ||
      !process.env.PUSHER_KEY ||
      !process.env.PUSHER_SECRET ||
      !process.env.PUSHER_CLUSTER
    ) {
      throw new NotFoundException('PusherService: API Key not found');
    }

    this.pusher = new Pusher({
      appId: process.env.PUSHER_ID,
      key: process.env.PUSHER_KEY,
      secret: process.env.PUSHER_SECRET,
      cluster: process.env.PUSHER_CLUSTER,
      useTLS: true,
    });
  }

  async sendCounselOnlineAsync(seq: number, userName: string): Promise<Response> {
    if (!process.env.PUSHER_CHEONGMAC) {
      throw new NotFoundException('PusherService: API Key not found');
    }
    return this.pusher.trigger(process.env.PUSHER_CHEONGMAC, EventTypes.COUNSEL_ONLINE, {
      seq,
      message: `'${userName}' 님께서 온라인 상담을 신청하셨습니다.`,
    });
  }

  async sendCounselTelAsync(seq: number, userName: string): Promise<Response> {
    if (!process.env.PUSHER_CHEONGMAC) {
      throw new NotFoundException('PusherService: API Key not found');
    }
    return this.pusher.trigger(process.env.PUSHER_CHEONGMAC, EventTypes.COUNSEL_ONLINE, {
      seq,
      message: `'${userName}' 님께서 전화 상담을 신청하셨습니다.`,
    });
  }
}
