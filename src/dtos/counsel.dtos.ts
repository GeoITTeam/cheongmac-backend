import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CounselTelDetailDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userPhoneNumber: string;

  @ApiProperty({ type: String, maxLength: 255 })
  charge: string;

  @ApiProperty({ type: Boolean })
  isDone: boolean;

  @ApiProperty({ type: Date })
  doneDate: Date;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class CounselTelPreviewDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userPhoneNumber: string;

  @ApiProperty({ type: String, maxLength: 255 })
  charge: string;

  @ApiProperty({ type: Boolean })
  isDone: boolean;

  @ApiProperty({ type: Date })
  doneDate: Date;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class CreateCounselTelInput {
  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userPhoneNumber: string;
}

export class DeleteCounselTelInput {
  @ApiProperty({ type: Number })
  id: number;
}

export class UpdateCounselTelDoneInput {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: String, maxLength: 255 })
  charge: string;
}
