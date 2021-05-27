import { ApiProperty } from '@nestjs/swagger';

export class DeleteAttachmentInput {
  @ApiProperty({ type: String })
  fileUrl: string;
}

export class DeleteAttachmentByBoardInput {
  @ApiProperty({ type: Number })
  boardSeq: number;

  @ApiProperty({ type: String })
  fileUrl: string;
}

export class DeleteEditorImageInput {
  @ApiProperty({ type: String })
  fileUrl: string;
}

export class DeleteEditorImagesInput {
  @ApiProperty({ type: [String] })
  fileNames: string[];
}

export class DeletePopupImageInput {
  @ApiProperty({ type: String })
  fileUrl: string;
}
