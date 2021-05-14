import { ApiProperty } from '@nestjs/swagger';

export class MemberPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  userCode: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userType: string;

  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  name: string;

  @ApiProperty({ type: String, maxLength: 255 })
  hp: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  lastlogindate: Date;
}

export class SignInInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;

  @ApiProperty({ type: String, maxLength: 255 })
  passwd: string;
}

export class UpdateVisitInput {
  @ApiProperty({ type: String, maxLength: 255 })
  id: string;
}
