import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class WithPrevNext<T> {
  @ApiProperty({ nullable: true })
  prev: T | null;

  @ApiProperty()
  current: T;

  @ApiProperty({ nullable: true })
  next: T | null;
}

export class PaginatedItemsViewModel<T> {
  @ApiProperty({ type: Number })
  @IsNotEmpty()
  pageIndex: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  pageSize: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  count: number;

  @ApiProperty()
  @IsNotEmpty()
  data: T[];

  constructor(pageIndex: number, pageSize: number, count: number, data: T[]) {
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
    this.count = count;
    this.data = data;
  }
}
