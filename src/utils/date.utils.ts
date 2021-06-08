import DayJS from 'dayjs';

export const getDayType = (currentKoreaDay: number): 'normal' | 'saturday' | 'sunday' => {
  if (currentKoreaDay === 0) {
    return 'sunday';
  }
  if (currentKoreaDay === 1) {
    return 'saturday';
  }

  return 'normal';
};

export const getReserveDateByOnlineReservation = (
  currentKoreaHour: number,
  dayType: 'normal' | 'saturday' | 'sunday',
): string => {
  if (currentKoreaHour > 19) {
    return DayJS()
      .tz('Asia/Seoul')
      .add(1, 'days')
      .set('hours', 8)
      .set('minutes', 0)
      .set('seconds', 0)
      .format('YYYY-MM-DD HH:mm:ss');
  }

  // 예약일은 보낸시각이 0~7시 일 경우 같은날 8시 00분
  return DayJS().tz('Asia/Seoul').set('hours', 8).set('minutes', 0).set('seconds', 0).format('YYYY-MM-DD HH:mm:ss');
};
