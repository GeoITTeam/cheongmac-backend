import { IncomingMessage } from 'http';
import { request, RequestOptions } from 'https';
import { makeMultipartData } from './parser';

export const sendAsync = async (data: Record<string, string>): Promise<string> => {
  const { dataString, multipartHeaders } = makeMultipartData(data);
  const options: RequestOptions = {
    headers: multipartHeaders,
    method: 'POST',
  };

  const res: IncomingMessage = await new Promise((resolve, reject) => {
    const req = request('https://sslsms.cafe24.com/sms_sender.php', options, resolve);
    req.write(dataString);
    req.end();
    req.on('error', reject);
  });

  let resData = '';

  // eslint-disable-next-line no-return-assign
  res.on('data', (chunk) => (resData += chunk));

  await new Promise((resolve, reject) => {
    res.on('error', reject);
    res.on('end', resolve);
  });

  return resData;
};
