export type NaverSMSMessage = {
  to: string;
  subject?: string;
  content?: string;
};

export type NaverSMSFile = {
  name: string;
  body: string;
};

export type SendSMSRequest = {
  type: 'SMS' | 'LMS' | 'MMS';
  contentType?: 'COMM' | 'AD';
  countryCode?: string;
  from: string;
  subject?: string; // LMS, MMS에서만 사용 가능
  content: string;
  messages: NaverSMSMessage[];
  files?: NaverSMSFile[];
  reserveTime?: string; // yyyy-MM-dd HH:mm
  reserveTimeZone?: string;
  scheduleCode?: string;
};

export type SendSMSDTO = {
  requestId: string;
  requestTime: string;
  statusCode: string;
  statusName: 'success' | 'fail';
};
