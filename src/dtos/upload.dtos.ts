import { ApiProperty } from '@nestjs/swagger';

export class UploadedResultDto {
  @ApiProperty({ type: String })
  fileName: string;

  @ApiProperty({ type: String })
  blobUrl: string;

  @ApiProperty({ type: Number })
  fileSizeBytes: number;
}
