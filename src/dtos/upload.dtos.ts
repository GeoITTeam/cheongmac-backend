import { ApiProperty } from '@nestjs/swagger';

export class DeleteEditorImageInput {
  @ApiProperty({ type: String })
  fileName: string;
}

export class DeleteEditorImagesInput {
  @ApiProperty({ type: [String] })
  fileNames: string[];
}
