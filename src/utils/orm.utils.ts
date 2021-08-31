import { btoa, encodeByType } from 'typeorm-cursor-pagination/lib/utils';

export const encodeSeq = (seq: number): string => {
  const value = encodeByType('number', seq);
  const payload = `seq:${value}`;

  return btoa(payload);
};
