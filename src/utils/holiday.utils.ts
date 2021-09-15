import DayJS from 'dayjs';

export interface HolidayItem {
  name: string;
  dateString: string;
}
export const holidays: HolidayItem[] = [
  { name: '1월1일', dateString: '20210101' },
  { name: '설날', dateString: '20210211' },
  { name: '설날', dateString: '20210212' },
  { name: '설날', dateString: '20210213' },
  { name: '삼일절', dateString: '20210301' },
  { name: '어린이날', dateString: '20210301' },
  { name: '부처님오신날', dateString: '20210519' },
  { name: '현충일', dateString: '20210606' },
  { name: '광복절', dateString: '20210815' },
  { name: '광복절 대체공휴일', dateString: '20210816' },
  { name: '추석', dateString: '20210920' },
  { name: '추석', dateString: '20210921' },
  { name: '추석', dateString: '20210922' },
  { name: '개천절', dateString: '20211003' },
  { name: '개천절 대체공휴일', dateString: '20211004' },
  { name: '한글날', dateString: '20211009' },
  { name: '한글날 대체공휴일', dateString: '20211011' },
  { name: '크리스마스', dateString: '20211225' },
];

export const checkHoliday = (date: Date): boolean => {
  const koreaDate = DayJS(date).tz('Asia/Seoul');
  if (koreaDate.day() === 0 || holidays.find((h) => h.dateString === koreaDate.format('YYYYMMDD'))) {
    return true;
  }

  return false;
};
