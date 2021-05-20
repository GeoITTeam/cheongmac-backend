import { IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class ResultAllResponse {
  @IsString()
  @IsOptional()
  uid?: string;

  @IsString()
  @IsOptional()
  msgIdx?: string;

  @IsString()
  @IsOptional()
  resultCode?: string;

  @IsString()
  @IsOptional()
  requestAt?: string;

  @IsString()
  @IsOptional()
  receivedAt?: string;

  @IsString()
  @IsOptional()
  bsid?: string;
}

export class BizResultAllResponse {
  @IsString()
  responseCode: string;

  @IsString()
  msg: string;

  result: ResultAllResponse[];
}

export class AlimTalkButton {
  @IsString()
  @MaxLength(28)
  name: string;

  @IsString()
  @MaxLength(2)
  type: 'AL' | 'WL';

  @IsString()
  @IsOptional()
  'scheme_android'?: string;

  @IsString()
  @IsOptional()
  'scheme_ios'?: string;

  @IsString()
  @IsOptional()
  'url_mobile'?: string;

  @IsString()
  @IsOptional()
  'url_pc'?: string;
}

export class AlimTalkAttachment {
  button: AlimTalkButton[];
}

export class BizAlimTalkInput {
  @IsString()
  @MaxLength(40)
  msgIdx: string;

  @IsString()
  @MaxLength(6)
  countryCode: string;

  // NOTE: recipient 또는 appUserId 중 1가지 필수 입력
  @IsNumber()
  @MaxLength(6)
  @IsOptional()
  recipient?: string; // 수신자 번호 예) 01012345678, 010-1234-5678

  @IsString()
  @MaxLength(40)
  senderKey: string; // 카카오 발신 프로필 키

  // NOTE: recipient 또는 appUserId 중 1가지 필수 입력
  @IsString()
  @MaxLength(20)
  @IsOptional()
  appUserId?: string;

  @IsString()
  @MaxLength(20)
  @IsOptional()
  orgCode?: string; // 부서 구분 코드

  @IsString()
  @MaxLength(1000)
  message: string;

  @IsString()
  @MaxLength(30)
  tmpltCode: string; // 등록한 템플릿의 템플릿 코드

  @IsString()
  @MaxLength(50)
  @IsOptional()
  title?: string; // 템플릿 내용 중 강조 표기할 핵심 정보

  @IsString()
  @MaxLength(8)
  resMethod: string; // 전송 방식 : PUSH

  @IsNumber()
  @IsOptional()
  price?: number; // 사용자에게 전달될 메시지 내 포함된 가격/금액/결제금액

  @IsString()
  @MaxLength(3)
  @IsOptional()
  currencyType?: string; // 부서 구분 코드

  attach?: AlimTalkAttachment;
}

export class BizAlimTalkResponse {
  @IsString()
  responseCode: string;

  @IsString()
  msg: string;
}

export class AlimTalkBatchReqMessage {
  @IsString()
  @MaxLength(40)
  msgIdx: string;

  @IsString()
  @MaxLength(6)
  countryCode: string;

  // NOTE: recipient 또는 appUserId 중 1가지 필수 입력
  @IsNumber()
  @MaxLength(6)
  @IsOptional()
  recipient?: string; // 수신자 번호 예) 01012345678, 010-1234-5678

  @IsString()
  @MaxLength(40)
  senderKey: string; // 카카오 발신 프로필 키

  // NOTE: recipient 또는 appUserId 중 1가지 필수 입력
  @IsString()
  @MaxLength(20)
  @IsOptional()
  appUserId?: string;

  @IsString()
  @MaxLength(20)
  @IsOptional()
  orgCode?: string; // 부서 구분 코드

  @IsString()
  @MaxLength(1000)
  message: string;

  @IsString()
  @MaxLength(30)
  tmpltCode: string; // 등록한 템플릿의 템플릿 코드

  @IsString()
  @MaxLength(50)
  @IsOptional()
  title?: string; // 템플릿 내용 중 강조 표기할 핵심 정보

  @IsString()
  @MaxLength(8)
  resMethod: string; // 전송 방식 : PUSH

  attach?: AlimTalkAttachment;
}

export class BizAlimTalkBatchInput {
  msgList: AlimTalkBatchReqMessage[];
}

export class AlimTalkBatchResMessage {
  @IsString()
  @MaxLength(40)
  msgIdx: string;

  @IsString()
  responseCode: string;
}

export class BizAlimTalkBatchResponse {
  @IsString()
  responseCode: string;

  @IsString()
  msg: string;

  msgList?: AlimTalkBatchResMessage[];
}

export class BizTokenInput {
  @IsString()
  @MaxLength(30)
  bsid: string;

  @IsString()
  @MaxLength(40)
  passwd: string;

  @IsNumber()
  @IsOptional()
  expire?: number; // 분 단위 [60 ~ 1440, 1시간 ~ 24시간]
}

export class BizTokenResponse {
  @IsString()
  responseCode: string;

  @IsString()
  @IsOptional()
  token?: string; // 성공일 경우에만 값 존재

  @IsString()
  @IsOptional()
  msg?: string; // 실패일 경우에만 값 존재
}
