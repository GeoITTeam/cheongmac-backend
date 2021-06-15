import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReserveDetailDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  uid: string;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: Number })
  hits: number;

  @ApiProperty({ type: Boolean })
  isPublic: boolean;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class ReservePreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  uid: string;

  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  userTel?: string;

  @ApiProperty({ type: Boolean })
  isPublic: boolean;

  @ApiProperty({ type: Boolean })
  hasComments: boolean;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}

export class ReserveTelPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userTel: string;

  @ApiProperty({ type: Boolean })
  isFinished: boolean;

  @ApiProperty({ type: Date })
  createdAt: Date;
}

export class CreateReserveInput {
  @ApiProperty({ type: String, maxLength: 255 })
  subject: string;

  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userHP: string;

  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: Boolean })
  isPublic: boolean;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  password?: string;
}

export class CreateReserveTelInput {
  @ApiProperty({ type: String, maxLength: 255 })
  userName: string;

  @ApiProperty({ type: String, maxLength: 255 })
  @IsPhoneNumber('KR')
  userHP: string;
}

export class DeleteReserveInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class UpdateReserveCheckStateInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Boolean })
  checkState: boolean;
}
