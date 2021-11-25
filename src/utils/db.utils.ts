import { ValueTransformer } from 'typeorm';

export const stringTransformer: ValueTransformer = {
  // Old Mysql's Varchar read by Buffer issue (https://stackoverflow.com/questions/40303670)
  from: (value: string) => value.toString(),
  to: (value: string) => value,
};

export const generateRandomPassword = (passwordLength = 5): string => {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz!@ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let password = '';
  for (let i = 0; i <= passwordLength; i++) {
    const randomNumber = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNumber, randomNumber + 1);
  }

  return password;
};

export const userTypeFromValueOld = (value: string): string => {
  if (value === '1') {
    return 'admin';
  }
  if (value === '2') {
    return 'manager';
  }
  if (value === '8') {
    return 'withdrawal';
  }

  return 'user';
};

export const valueFromUserTypeOld = (userType: string): string => {
  if (userType === 'admin') {
    return '1';
  }
  if (userType === 'manager') {
    return '2';
  }
  if (userType === 'withdrawal') {
    return '8';
  }

  return '9';
};

export const rankFromValue = (value: 0 | 1 | 2 | 3): 'withdrawal' | 'admin' | 'manager' | 'user' => {
  if (value === 0) {
    return 'withdrawal';
  }
  if (value === 1) {
    return 'admin';
  }
  if (value === 2) {
    return 'manager';
  }

  return 'user';
};

export const valueFromRank = (userType: 'withdrawal' | 'admin' | 'manager' | 'user'): 0 | 1 | 2 | 3 => {
  if (userType === 'withdrawal') {
    return 0;
  }
  if (userType === 'admin') {
    return 1;
  }
  if (userType === 'manager') {
    return 2;
  }

  return 3;
};
