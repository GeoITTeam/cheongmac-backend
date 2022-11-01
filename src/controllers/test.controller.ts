import DayJS from 'dayjs';
import Timezonelugin from 'dayjs/plugin/timezone';
import UTCPlugin from 'dayjs/plugin/utc';
import { Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { getDayType, getNeedReserve, getReserveDate } from '../utils';
import { RecieverData, SMSService } from '../services';

DayJS.extend(Timezonelugin);
DayJS.extend(UTCPlugin);

@Controller({
  path: 'testing',
  version: '2',
})
@ApiTags('Testing')
export default class TestController {
  constructor(private readonly smsSvc: SMSService) {}

  @Post('reservations/online')
  @ApiOperation({ summary: '상담 등록 테스트' })
  async createReservationAsync(): Promise<any> {
    const lines = ['010-5292-7992'];

    const currentKoreaDate = DayJS().tz('Asia/Seoul');
    const currentKoreaHour = currentKoreaDate.hour();
    const currentKoreaDay = currentKoreaDate.day();
    const dayType = getDayType(currentKoreaDay);

    const needReserve = getNeedReserve(currentKoreaHour, dayType);
    const reserveDate = getReserveDate(currentKoreaHour, dayType);

    await this.smsSvc.sendMultipleSMSAsync(
      lines.map((l) => ({ receiver: '이재왕', phoneNumber: l } as RecieverData)),
      '님께서 온라인상담을 신청하셨습니다.',
      needReserve ? new Date(reserveDate) : undefined,
      1,
    );

    return {
      currentKoreaHour,
      currentKoreaDay,
      dayType,
      needReserve,
      reserveDate,
    };
  }
}
