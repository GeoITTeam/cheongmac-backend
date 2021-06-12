import DayJS from 'dayjs';

export const getDayType = (currentKoreaDay: number): 'normal' | 'saturday' | 'sunday' => {
  if (currentKoreaDay === 0) {
    return 'sunday';
  }
  if (currentKoreaDay === 6) {
    return 'saturday';
  }

  return 'normal';
};

export const getNeedReserve = (currentKoreaHour: number, dayType: 'normal' | 'saturday' | 'sunday'): boolean => {
  // 평일; PM7 ~ 다음날 AM7 일 때 예약문자로 변환
  if (dayType === 'normal' && (currentKoreaHour > 18 || currentKoreaHour < 7)) {
    return true;
  }
  // 토요일; (AM0 ~ AM7) or (PM1 이후의 모든 문자)는 예약문자로 변환
  if (dayType === 'saturday' && (currentKoreaHour > 12 || currentKoreaHour < 7)) {
    return true;
  }
  // 일요일; 모든 문자는 예약문자로 변환
  if (dayType === 'sunday') {
    return true;
  }

  return false;
};

const getNoramlDayReserveDate = (currentKoreaHour: number): string => {
  // 보낸시각이 19~24시 일 경우 다음날 8시 00분
  if (currentKoreaHour > 18) {
    return DayJS()
      .tz('Asia/Seoul')
      .add(1, 'days')
      .set('hours', 8)
      .set('minutes', 0)
      .set('seconds', 0)
      .format('YYYY-MM-DD HH:mm:ss');
  }

  // 보낸시각이 0~7시 일 경우 같은날 8시 00분
  return DayJS().tz('Asia/Seoul').set('hours', 8).set('minutes', 0).set('seconds', 0).format('YYYY-MM-DD HH:mm:ss');
};

const getSaturdayReserveDate = (currentKoreaHour: number): string => {
  // 보낸시각이 13~24시 일 경우 월요일 8시 00분
  if (currentKoreaHour > 12) {
    return DayJS()
      .tz('Asia/Seoul')
      .add(2, 'days') // 월요일을 만들어 주기 위해 2일을 더함
      .set('hours', 8)
      .set('minutes', 0)
      .set('seconds', 0)
      .format('YYYY-MM-DD HH:mm:ss');
  }

  // 보낸시각이 0~7시 일 경우 같은날 8시 00분
  return DayJS().tz('Asia/Seoul').set('hours', 8).set('minutes', 0).set('seconds', 0).format('YYYY-MM-DD HH:mm:ss');
};

const getSundayReserveDate = (): string =>
  // 모든 알림은 다음날(월요일) 8시 00분
  DayJS()
    .tz('Asia/Seoul')
    .add(1, 'days')
    .set('hours', 8)
    .set('minutes', 0)
    .set('seconds', 0)
    .format('YYYY-MM-DD HH:mm:ss');

export const getReserveDateByOnlineReservation = (
  currentKoreaHour: number,
  dayType: 'normal' | 'saturday' | 'sunday',
): string => {
  if (dayType === 'sunday') {
    return getSundayReserveDate();
  }
  if (dayType === 'saturday') {
    return getSaturdayReserveDate(currentKoreaHour);
  }

  return getNoramlDayReserveDate(currentKoreaHour);
};
