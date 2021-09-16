import CryptoJS from 'crypto-js';

export const makeSignature = (
  method: 'GET' | 'POST',
  url: string,
  timestamp: string,
  accessKey: string,
  secretKey: string,
): string => {
  const space = ' '; // one space
  const newLine = '\n'; // new line

  const hmac = CryptoJS.algo.HMAC.create(CryptoJS.algo.SHA256, secretKey);
  hmac.update(method);
  hmac.update(space);
  hmac.update(url);
  hmac.update(newLine);
  hmac.update(timestamp);
  hmac.update(newLine);
  hmac.update(accessKey);

  const hash = hmac.finalize();

  return hash.toString(CryptoJS.enc.Base64);
};
