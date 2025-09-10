import { ApiProperty } from '@nestjs/swagger';

export class VisitorDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String })
  userIp: string;

  @ApiProperty({ type: String })
  keyword: string;

  @ApiProperty({ type: String })
  city: string;

  @ApiProperty({ type: String })
  dong: string;

  @ApiProperty({ type: String })
  latitude: string;

  @ApiProperty({ type: String })
  longitude: string;

  @ApiProperty({ type: String })
  provider: string;

  @ApiProperty({ type: String })
  platform: string;

  @ApiProperty({ type: String })
  createdAt: string;

  @ApiProperty({ type: String })
  updatedAt: string;

  @ApiProperty({ type: Number, required: false })
  visitCount?: number;

  @ApiProperty({ type: Number, required: false })
  totalPages?: number;

  // ✅ 추가: 동일 IP의 "키워드별 누적 통계"
  @ApiProperty({
    required: false,
    type: 'array',
    items: {
      type: 'object',
      properties: {
        keyword: { type: 'string' },
        count: { type: 'number' },
      },
    },
    description:
      '해당 IP로 접속 시 사용된 키워드와 누적 횟수 배열. 예) [{ keyword: "청맥병원", count: 17 }, { keyword: "부산청맥병원", count: 1 }]',
  })
  keywordStats?: Array<{ keyword: string; count: number }>;

  // ✅ 추가: UA로부터 파생한 분류 결과(모바일/데스크탑)와 모델명
  @ApiProperty({
    type: String,
    required: false,
    description: 'UA 기반 디바이스 유형: mobile | desktop | tablet | unknown',
  })
  platformDeviceType?: 'mobile' | 'desktop' | 'tablet' | 'unknown';

  @ApiProperty({ type: String, required: false, description: 'UA 기반 디바이스 모델(예: SM-S921N, iPhone 등)' })
  platformDeviceModel?: string;
}
