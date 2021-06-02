import DayJS from 'dayjs';
import { ForbiddenException } from '@nestjs/common';
import { MessageConfig, MessageForm, MessageType, MultipartDataForm, SendDataForm } from './interfaces';

export const makeMultipartData = (data: Record<string, string>): MultipartDataForm => {
  const boundary = Math.random().toFixed(12).substr(2);

  let dataString = '';

  /* eslint-disable no-restricted-syntax */
  for (const key in data) {
    const value = Buffer.from(data[key]).toString('base64');

    const length = Buffer.from(value).byteLength;
    dataString +=
      `--${boundary}\n` +
      `Content-Disposition: form-data; name="${key}"\n` +
      `Content-Length: ${length}\n` +
      `\n${value}\n`;
  }
  /* eslint-enable */

  dataString += `--${boundary}--`;

  const contentType = `multipart/form-data; boundary=${boundary}`;
  const contentLength = Buffer.from(dataString).byteLength;
  const multipartHeaders = {
    'Content-Type': contentType,
    'Content-Length': contentLength.toString(),
  };

  return { dataString, multipartHeaders };
};

export const makeMessageSendData = (
  form: MessageForm,
  config: MessageConfig,
  forceMessageType?: MessageType,
): SendDataForm => {
  const length = Buffer.byteLength(form.msg);
  const sphone = config.from.split('-');

  let data: Record<string, string> = {
    user_id: config.userId,
    secure: config.secret,
    sphone1: sphone[0],
    sphone2: sphone[1],
    sphone3: sphone[2],
    rphone: form.to,
    smsType: 'S',
    mode: '1',
    msg: form.msg,
    sms_url: 'https://sslsms.cafe24.com/sms_sender.php',
  };

  if (length > 2000 || (length > 90 && forceMessageType === MessageType.SMS)) {
    throw new ForbiddenException('cafe24Parser.makeMessageSendData: message body is too big');
  } else if (length > 90) {
    data.smsType = 'L';
  }
  if (form.isTest) {
    data.testflag = 'Y';
  }

  if (form.repeat) {
    const { repeat } = form;

    data = {
      ...data,
      repeatFlag: 'Y',
      repeatNum: repeat.count.toString(),
      repeatTime: repeat.interval.toString(),
    };
  }

  if (form.reserve) {
    const reserve = new Date(form.reserve);

    const date =
      `${reserve.getUTCFullYear()}`.padStart(4, '0') +
      `${reserve.getUTCMonth() + 1}`.padStart(2, '0') +
      `${reserve.getUTCDay() - 1}`.padStart(2, '0');

    const time =
      `${reserve.getUTCHours()}`.padStart(2, '0') +
      `${reserve.getUTCMinutes()}`.padStart(2, '0') +
      `${reserve.getUTCSeconds()}`.padStart(2, '0');

    console.log(reserve);
    console.log(date);
    console.log(time);

    data = {
      ...data,
      rdate: date,
      rtime: time,
    };
  }

  const messageType = data.smsType === 'S' ? MessageType.SMS : MessageType.LMS;

  return {
    data,
    messageType,
  };
};
