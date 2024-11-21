import { ApiProperty } from '@nestjs/swagger';

export class CreateHomeQuestionInput {
  @ApiProperty({ type: String })
  link: string;

  @ApiProperty({ type: String })
  iconUrl: string;

  @ApiProperty({ type: String })
  titleKO: string;

  @ApiProperty({ type: String })
  titleEN: string;

  @ApiProperty({ type: String })
  titleJP: string;
}

export class UpdateHomeQuestionInput {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: Number })
  order: number;

  @ApiProperty({ type: String })
  link: string;

  @ApiProperty({ type: String })
  iconUrl: string;

  @ApiProperty({ type: String })
  titleKO: string;

  @ApiProperty({ type: String })
  titleEN: string;

  @ApiProperty({ type: String })
  titleJP: string;
}

export class HomeQuestionDto {
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty({ type: Number })
  order: number;

  @ApiProperty({ type: String })
  link: string;

  @ApiProperty({ type: String })
  iconUrl: string;

  @ApiProperty({ type: String })
  titleKO: string;

  @ApiProperty({ type: String })
  titleEN: string;

  @ApiProperty({ type: String })
  titleJP: string;

  @ApiProperty({ type: Date })
  createdAt: Date;

  @ApiProperty({ type: Date })
  updatedAt: Date;
}
