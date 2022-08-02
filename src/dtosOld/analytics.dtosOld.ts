import { ApiProperty } from '@nestjs/swagger';

export class CreateLogEntranceInput {
  @ApiProperty({ type: String, maxLength: 255 })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  platform?: string;
}

export class CreateLogEntrancePowerLinkInput {
  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  keyword: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  platform?: string;
}

export class CreateLogRecommendationInput {
  @ApiProperty({ type: Number })
  answer1: 1 | 2;

  @ApiProperty({ type: Number })
  answer2: 1 | 2 | 3 | 4;

  @ApiProperty({ type: Number })
  answer3: 1 | 2 | 3 | 4;

  @ApiProperty({ type: Number })
  answer4: 1 | 2;

  @ApiProperty({ type: Number })
  answer5: 1 | 2 | 3 | 4;

  @ApiProperty({ enum: ['jeon', 'kim', 'jang', 'park'] })
  result: 'jeon' | 'kim' | 'jang' | 'park';
}
