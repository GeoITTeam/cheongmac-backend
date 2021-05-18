import { Controller, Body, Delete, NotAcceptableException, Post, Req, ForbiddenException } from '@nestjs/common';
import { ApiConsumes, ApiTags, ApiOperation } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { ApiFile, ApiFiles } from '../infrastructure/decorators';
import { BlobService } from '../shared/services';
import { DeleteEditorImageInput, DeleteEditorImagesInput } from '../dtos';

@ApiTags('Upload')
@Controller('upload')
export default class UploadController {
  constructor(private readonly blobSvc: BlobService) {}

  @Delete('editor/image')
  @ApiOperation({ summary: 'Blob 에서 에디터 내부의 이미지 삭제 (Single)' })
  async deleteImage(@Body() req: DeleteEditorImageInput): Promise<boolean> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.deleteImage: blob container name not found');
    }

    await this.blobSvc.deleteBlobAsync(process.env.BLOB_EDITOR_CONTAINER, req.fileName);

    return true;
  }

  @Delete('editor/images')
  @ApiOperation({ summary: 'Blob 에서 에디터 내부의 이미지 삭제 (Multiple)' })
  async deleteImages(@Body() req: DeleteEditorImagesInput): Promise<boolean> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.deleteImage: blob container name not found');
    }

    await this.blobSvc.deleteBlobsAsync(process.env.BLOB_EDITOR_CONTAINER, req.fileNames);

    return true;
  }

  @Post('editor/image')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에에디터 내부의 이미지 업로드 (Single)' })
  async uploadImage(@Req() req: FastifyRequest): Promise<string> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImage: blob container name not found');
    }

    const uploadedImage = await req.file();
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadImage: Uploading file was failed');
    }

    return result;
  }

  @Post('editor/images')
  @ApiConsumes('multipart/form-data')
  @ApiFiles('images')
  @ApiOperation({ summary: 'Blob 에에디터 내부의 이미지 업로드 (Multiple)' })
  async uploadImages(@Req() req: FastifyRequest): Promise<string[]> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImages: blob container name not found');
    }

    // NOTE: This is not error. this is in official docs with `fasitfy-multipart`
    const uploadedImages = await req.files();
    const results = await this.blobSvc.uploadBlobsAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedImages);
    if (!results) {
      throw new NotAcceptableException('UploadController.uploadImages: Uploading files was failed');
    }

    return results;
  }
}
