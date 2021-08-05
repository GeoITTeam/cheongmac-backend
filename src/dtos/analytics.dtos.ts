import { ApiProperty } from '@nestjs/swagger';

export class CreateLogEntranceInput {
  @ApiProperty({ type: String, maxLength: 255 })
  keyword: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  countryCode?: string;
}

export class CreateLogRecommendationInput {
  @ApiProperty({ type: Number })
  answer1: number;

  @ApiProperty({ type: Number })
  answer2: number;

  @ApiProperty({ type: Number })
  answer3: number;

  @ApiProperty({ type: Number })
  answer4: number;

  @ApiProperty({ type: Number })
  answer5: number;
}
