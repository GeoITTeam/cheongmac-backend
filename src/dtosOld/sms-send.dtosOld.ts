import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SentAlimTalkPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ enum: ['01', '02', '004', '005', '07', '08', '09', '10'] })
  code: '01' | '02' | '004' | '005' | '07' | '08' | '09' | '10';

  @ApiProperty({ type: String, maxLength: 255 })
  content: string;

  @ApiProperty({ type: String, maxLength: 255 })
  to: string;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class SentSMSPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  fromName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  fromHP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  toName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  toHP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  msg: string;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class SendAlimTalk01Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: Date })
  reserveDate: Date;
}

export class SendAlimTalk02Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;

  @ApiProperty({ type: Date })
  reserveDate: Date;
}

export class SendAlimTalk004Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;
}

export class SendAlimTalk005Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: Date })
  birthDate: Date;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;
}

export class SendAlimTalk07Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: Date })
  birthDate: Date;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;

  @ApiProperty({ type: String, maxLength: 255 })
  relation: string;
}

export class SendAlimTalk08Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;

  @ApiProperty({ type: String, maxLength: 255 })
  relation: string;
}

export class SendAlimTalk09Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;

  @ApiProperty({ type: String, maxLength: 255 })
  relation: string;
}

export class SendAlimTalk10Input {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;

  @ApiProperty({ type: String, maxLength: 255 })
  patientName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  treatment: string;

  @ApiProperty({ type: String, maxLength: 255 })
  relation: string;
}

export class AlimTalkReceiverData {
  @ApiProperty({ type: String, maxLength: 255 })
  receiverUsername: string;

  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  to: string;
}

export class SendAlimTalkBatchInput {
  @ApiProperty({ type: String, maxLength: 255 })
  senderUsername: string;

  @ApiProperty({ type: [AlimTalkReceiverData] })
  receiverData: AlimTalkReceiverData[];

  @ApiProperty({ type: String, maxLength: 255 })
  message: string;

  @ApiProperty({ type: String, maxLength: 3 })
  templateCode: '01' | '02';
}

export class SendSMSInput {
  @ApiProperty({ type: String, maxLength: 255 })
  fromName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  toName: string;

  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  toHP: string;

  @ApiProperty({ type: String, maxLength: 255 })
  msg: string;

  @ApiProperty({ type: Date, nullable: true })
  reserveDate?: Date;
}

export class ReceiverData {
  @ApiProperty({ type: String, maxLength: 255 })
  toName: string;

  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  toHP: string;
}

export class SendMultipleSMSInput {
  @ApiProperty({ type: String, maxLength: 255 })
  fromName: string;

  @ApiProperty({ type: [ReceiverData] })
  toData: ReceiverData[];

  @ApiProperty({ type: String, maxLength: 255 })
  msg: string;

  @ApiProperty({ type: Date, nullable: true })
  reserveDate?: Date;
}

export class DeleteSentAlimTalkInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class DeleteSentSMSInput {
  @ApiProperty({ type: Number })
  seq: number;
}
