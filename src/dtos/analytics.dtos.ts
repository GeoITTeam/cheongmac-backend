import { ApiProperty } from '@nestjs/swagger';

export class CreateLogEntranceInput {
  @ApiProperty({ type: String, maxLength: 255 })
  keyword: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userIp: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  countryCode?: string;
}
