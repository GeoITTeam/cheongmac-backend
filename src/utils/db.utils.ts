import { ValueTransformer } from 'typeorm';

export const stringTransformer: ValueTransformer = {
  // Old Mysql's Varchar read by Buffer issue (https://stackoverflow.com/questions/40303670)
  from: (value: string) => value.toString(),
  to: (value: string) => value,
};
