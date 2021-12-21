import { AlimTalkButton } from './interfaces';

export const getTemplate01Button = (): AlimTalkButton => ({
  name: '청맥병원 오시는길',
  type: 'AL',
  /* eslint-disable max-len */
  scheme_android:
    'https://map.naver.com/v5/entry/place/13350806?c=14366822.8606949,4185199.3501993,13,0,0,0,dh&placePath=%2Fhome%3Fentry=plt',
  scheme_ios:
    'https://map.naver.com/v5/entry/place/13350806?c=14366822.8606949,4185199.3501993,13,0,0,0,dh&placePath=%2Fhome%3Fentry=plt',
  url_mobile:
    'https://map.naver.com/v5/entry/place/13350806?c=14366822.8606949,4185199.3501993,13,0,0,0,dh&placePath=%2Fhome%3Fentry=plt',
  url_pc:
    'https://map.naver.com/v5/entry/place/13350806?c=14366822.8606949,4185199.3501993,13,0,0,0,dh&placePath=%2Fhome%3Fentry=plt',
  /* eslint-enable */
});

export const getTemplate02Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'http://www.yeshazi.com/',
  url_pc: 'http://www.yeshazi.com/',
});

export const getTemplate004Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplate005Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplate07Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplate08Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplate09Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplate10Button = (): AlimTalkButton => ({
  name: '청맥병원 홈페이지',
  type: 'WL',
  url_mobile: 'https://www.yeshazi.com/',
  url_pc: 'https://www.yeshazi.com/',
});

export const getTemplateByCode = (
  tmpltCode: '01' | '02' | '004' | '005' | '07' | '08' | '09' | '10',
): AlimTalkButton => {
  if (tmpltCode === '02') {
    return getTemplate02Button();
  }
  if (tmpltCode === '004') {
    return getTemplate004Button();
  }
  if (tmpltCode === '005') {
    return getTemplate005Button();
  }
  if (tmpltCode === '07') {
    return getTemplate07Button();
  }
  if (tmpltCode === '08') {
    return getTemplate08Button();
  }
  if (tmpltCode === '09') {
    return getTemplate09Button();
  }
  if (tmpltCode === '10') {
    return getTemplate10Button();
  }

  return getTemplate01Button();
};
