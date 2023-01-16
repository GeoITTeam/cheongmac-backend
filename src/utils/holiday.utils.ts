import DayJS from 'dayjs';

export interface HolidayItem {
  name: string;
  dateString: string;
}
export const holidays: HolidayItem[] = [
  { name: '1월1일', dateString: '20230101' },
  { name: '설날', dateString: '20230121' },
  { name: '설날', dateString: '20230122' },
  { name: '설날', dateString: '20230123' },
  { name: '삼일절', dateString: '20230301' },
  { name: '어린이날', dateString: '20230505' },
  { name: '부처님오신날', dateString: '20230527' },
  { name: '현충일', dateString: '20230606' },
  { name: '광복절', dateString: '20230815' },
  { name: '추석', dateString: '20230928' },
  { name: '추석', dateString: '20230929' },
  { name: '추석', dateString: '20230930' },
  { name: '개천절', dateString: '20231003' },
  { name: '한글날', dateString: '20231009' },
  { name: '크리스마스', dateString: '20231225' },
];

export const checkHoliday = (date: Date): boolean => {
  const koreaDate = DayJS(date).tz('Asia/Seoul');
  if (koreaDate.day() === 0 || holidays.find((h) => h.dateString === koreaDate.format('YYYYMMDD'))) {
    return true;
  }

  return false;
};
