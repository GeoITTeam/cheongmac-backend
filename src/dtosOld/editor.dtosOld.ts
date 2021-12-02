import { ApiProperty } from '@nestjs/swagger';

export class AutoSaveInput {
  @ApiProperty({ type: String })
  contents: string;

  @ApiProperty({ type: Number })
  userSeq: number;
}
