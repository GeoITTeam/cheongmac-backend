import { convert } from 'html-to-text';

export const getPreviewFromHTML = (html: string): string => {
  const text = convert(html, {
    preserveNewlines: false,
    wordwrap: false,
  }).replace(/\n/g, '');
  if (text.length > 200) {
    return `${text.substring(0, 200)}...`;
  }

  return text;
};

export const getFileNameFromURL = (url: string): string => {
  if (url === '') {
    return '';
  }

  return url.substring(url.lastIndexOf('/') + 1);
};

export const getFileNamesFromURLs = (urls: string[]): string[] => urls.map((url) => getFileNameFromURL(url));

export const getDirectoryFromURL = (url: string): string => {
  if (url === '') {
    return '';
  }
  return `${url.substring(0, url.lastIndexOf('/'))}/`;
};

export const encodeBase64 = (value: string): string => Buffer.from(value, 'utf8').toString('base64');

export const decodeBase64 = (base64Value: string): string => Buffer.from(base64Value, 'base64').toString('ascii');
