import { IsNotEmpty } from 'class-validator';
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

export class EventsViewModel<T> {
  @ApiProperty({ type: Number })
  @IsNotEmpty()
  totalCount: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  totalMemoCount: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  totalForeignCount: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  totalSurgeryCount: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  totalBreakCount: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  data: T[];

  constructor(
    totalCount: number,
    totalMemoCount: number,
    totalForeignCount: number,
    totalSurgeryCount: number,
    totalBreakCount: number,
    data: T[],
  ) {
    this.totalCount = totalCount;
    this.totalMemoCount = totalMemoCount;
    this.totalForeignCount = totalForeignCount;
    this.totalSurgeryCount = totalSurgeryCount;
    this.totalBreakCount = totalBreakCount;
    this.data = data;
  }
}
