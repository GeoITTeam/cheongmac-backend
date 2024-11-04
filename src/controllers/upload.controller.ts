import {BadRequestException, Controller, ForbiddenException, NotAcceptableException, Post, Req} from '@nestjs/common';
import {ApiConsumes, ApiOperation, ApiTags} from '@nestjs/swagger';
import {FastifyRequest} from 'fastify';
import {UploadedResultDto} from '../dtos';
import {toUploadedResult, toUploadedResults} from '../extensions';
import {ApiFile, ApiFiles} from '../infrastructure/decorators';
import {BlobService} from '../shared/services';

@Controller({
  path: 'upload',
  version: '2',
})
@ApiTags('Upload')
export default class UploadController {
  constructor(private readonly blobSvc: BlobService) {}

  @Post('attachment/counsel')
  @ApiConsumes('multipart/form-data')
  @ApiFile('file')
  @ApiOperation({ summary: '의료진상담 게시글 첨부파일 업로드 (Single)' })
  async uploadAttachmentCounsel(@Req() req: FastifyRequest): Promise<UploadedResultDto> {
    if (!process.env.BLOB_ATTACHMENT_COUNSEL_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadAttachmentCounsel: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadAttachmentCounsel: Reqeust is not multipart');
    }

    const uploadeFile = await req.file();
    if (!uploadeFile) {
      throw new NotAcceptableException('UploadController.uploadAttachmentCounsel: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_ATTACHMENT_COUNSEL_CONTAINER, uploadeFile);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadAttachmentCounsel: Uploading file was failed');
    }

    return toUploadedResult(result);
  }

  @Post('attachments/counsel')
  @ApiConsumes('multipart/form-data')
  @ApiFiles('files')
  @ApiOperation({ summary: 'Blob 에에디터 내부의 이미지 업로드 (Multiple)' })
  async uploadImages(@Req() req: FastifyRequest): Promise<UploadedResultDto[]> {
    if (!process.env.BLOB_ATTACHMENT_COUNSEL_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImages: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadImages: Reqeust is not multipart');
    }

    // NOTE: This is not error. this is in official docs with `fasitfy-multipart`
    const uploadedImages = await req.files();
    const results = await this.blobSvc.uploadBlobsAsync(process.env.BLOB_ATTACHMENT_COUNSEL_CONTAINER, uploadedImages);
    if (!results) {
      throw new NotAcceptableException('UploadController.uploadImages: Uploading files was failed');
    }

    return toUploadedResults(results);
  }
}
