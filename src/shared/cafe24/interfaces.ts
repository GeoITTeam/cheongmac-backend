export interface MessageConfig {
  userId: string;
  secret: string;
  from: string;
}

export interface MessageRepeatConfig {
  count: number;
  interval: number;
}

export interface MessageForm {
  to: string;
  msg: string;
  title?: string;
  isTest?: boolean;
  reserve?: Date;
  repeat?: MessageRepeatConfig;
}

export enum MessageType {
  SMS = 'S',
  LMS = 'L',
}

export interface MultipartDataForm {
  dataString: string;
  multipartHeaders: Record<string, string>;
}

export interface SendDataForm {
  data: Record<string, string>;
  messageType: MessageType;
}
