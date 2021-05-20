import { ApiProperty } from '@nestjs/swagger';

export class DeleteAttachmentInput {
  @ApiProperty({ type: String })
  fileName: string;
}

export class DeleteAttachmentByBoardInput {
  @ApiProperty({ type: Number })
  boardSeq: number;

  @ApiProperty({ type: String })
  fileName: string;
}

export class DeleteEditorImageInput {
  @ApiProperty({ type: String })
  fileName: string;
}

export class DeleteEditorImagesInput {
  @ApiProperty({ type: [String] })
  fileNames: string[];
}
