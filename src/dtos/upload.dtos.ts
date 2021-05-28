import { ApiProperty } from '@nestjs/swagger';

export class UploadFileDto {
  @ApiProperty({ type: String })
  link: string;

  @ApiProperty({ type: String })
  name: string;
}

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
  fileUrls: string[];
}

export class DeletePopupImageInput {
  @ApiProperty({ type: String })
  fileUrl: string;
}
