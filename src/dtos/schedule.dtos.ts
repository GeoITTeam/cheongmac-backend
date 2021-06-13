import { ApiProperty } from '@nestjs/swagger';

export class EventPreviewDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Number })
  type: number;

  @ApiProperty({ type: Number })
  category: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  description?: string;

  @ApiProperty({ type: Date })
  start: Date;

  @ApiProperty({ type: Date })
  end: Date;

  @ApiProperty({ type: Boolean, nullable: true })
  allDay?: boolean;
}

export class CreateEventInput {
  @ApiProperty({ type: Number })
  type: number;

  @ApiProperty({ type: Number })
  category: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  description?: string;

  @ApiProperty({ type: Date })
  start: Date;

  @ApiProperty({ type: Date })
  end: Date;

  @ApiProperty({ type: Boolean, nullable: true })
  allDay?: boolean;
}

export class DeleteEventInput {
  @ApiProperty({ type: Number })
  seq: number;
}

export class UpdateEventInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Number })
  type: number;

  @ApiProperty({ type: Number })
  category: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255, nullable: true })
  description?: string;

  @ApiProperty({ type: Date })
  start: Date;

  @ApiProperty({ type: Date })
  end: Date;
}

export class UpdateEventDateInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Date })
  start: Date;

  @ApiProperty({ type: Date })
  end: Date;

  @ApiProperty({ type: Number, nullable: true })
  category?: number;

  @ApiProperty({ type: Boolean, nullable: true })
  allDay?: boolean;
}
