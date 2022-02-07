import DayJS from 'dayjs';

export interface HolidayItem {
  name: string;
  dateString: string;
}
export const holidays: HolidayItem[] = [
  { name: '1월1일', dateString: '20220101' },
  { name: '설날', dateString: '20220131' },
  { name: '설날', dateString: '20220201' },
  { name: '설날', dateString: '20220202' },
  { name: '삼일절', dateString: '20220301' },
  { name: '대통령선거', dateString: '20220309' },
  { name: '어린이날', dateString: '20220505' },
  { name: '부처님오신날', dateString: '20220508' },
  { name: '전국 동시 지방선거', dateString: '20220601' },
  { name: '현충일', dateString: '20220606' },
  { name: '제헌절', dateString: '20220717' },
  { name: '광복절', dateString: '20220815' },
  { name: '추석', dateString: '20220909' },
  { name: '추석', dateString: '20220910' },
  { name: '추석', dateString: '20220911' },
  { name: '추석 대체공휴일', dateString: '20220912' },
  { name: '개천절', dateString: '20221003' },
  { name: '한글날', dateString: '20221009' },
  { name: '한글날 대체공휴일', dateString: '20221010' },
  { name: '크리스마스', dateString: '20221225' },
];

export const checkHoliday = (date: Date): boolean => {
  const koreaDate = DayJS(date).tz('Asia/Seoul');
  if (koreaDate.day() === 0 || holidays.find((h) => h.dateString === koreaDate.format('YYYYMMDD'))) {
    return true;
  }

  return false;
};
