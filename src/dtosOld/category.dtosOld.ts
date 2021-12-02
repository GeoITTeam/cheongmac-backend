import { ApiProperty } from '@nestjs/swagger';

export class CategoryPreviewDto {
  @ApiProperty({ type: Number })
  level0: number;

  @ApiProperty({ type: Number })
  level1: number;

  @ApiProperty({ type: String, maxLength: 255 })
  title: string;

  @ApiProperty({ type: String, maxLength: 255 })
  sTitle: string;
}
