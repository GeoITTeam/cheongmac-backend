import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  NotAcceptableException,
  NotFoundException,
  Post,
  Req,
} from '@nestjs/common';
import {ApiConsumes, ApiOperation, ApiTags} from '@nestjs/swagger';
import {FastifyRequest} from 'fastify';
import {ApiFile, ApiFiles} from '../infrastructure/decorators';
import {BlobService} from '../shared/services';
import {
  DeleteAttachmentByBoardInput,
  DeleteAttachmentInput,
  DeleteEditorImageInput,
  DeleteEditorImagesInput,
  DeletePopupImageInput,
  UploadFileDto,
} from '../dtosOld';
import {StoryAttachmentRepository, StoryRepository} from '../repositories';
import {getFileNameFromURL, getFileNamesFromURLs} from '../utils';

@Controller({
  path: 'Upload',
  version: '1',
})
@ApiTags('Upload')
export default class UploadController {
  constructor(
    private readonly attachmentRepoS: StoryAttachmentRepository,
    private readonly storyRepo: StoryRepository,
    private readonly blobSvc: BlobService,
  ) {}

  @Delete('attachment')
  @ApiOperation({ summary: 'Blob 에서 게시글 첨부파일 삭제 (Single)' })
  async deleteAttachment(@Body() data: DeleteAttachmentInput): Promise<boolean> {
    if (!process.env.BLOB_ATTACHMENT_CONTAINER || !process.env.BLOB_BASE_URL) {
      throw new ForbiddenException('UploadController.deleteAttachment: blob container name not found');
    }
    if (!data || !data.fileUrl.startsWith(process.env.BLOB_BASE_URL)) {
      throw new BadRequestException('UploadController.deleteAttachment: data must be our own blob');
    }

    await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, getFileNameFromURL(data.fileUrl));

    return true;
  }

  @Delete('attachment/by/board')
  @ApiOperation({ summary: '게시글 첨부파일 삭제 by Board seq (Single)' })
  async deleteAttachmentByBoardSeq(@Body() data: DeleteAttachmentByBoardInput): Promise<boolean> {
    if (!process.env.BLOB_ATTACHMENT_CONTAINER || !process.env.BLOB_BASE_URL) {
      throw new ForbiddenException('UploadController.deleteAttachmentByBoardSeq: blob container name not found');
    }
    if (!data || !data.fileUrl.startsWith(process.env.BLOB_BASE_URL)) {
      throw new BadRequestException('UploadController.deleteAttachmentByBoardSeq: data must be our own blob');
    }

    await this.blobSvc.deleteBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, getFileNameFromURL(data.fileUrl));

    const board = await this.storyRepo.findByIdAsync(data.boardSeq);
    if (!board) {
      throw new NotFoundException('UploadController.deleteAttachment: Board not found');
    }

    await this.attachmentRepoS.deleteByBlobNameAsync(getFileNameFromURL(data.fileUrl));

    return true;
  }

  @Delete('editor/image')
  @ApiOperation({ summary: 'Blob 에서 에디터 내부의 이미지 삭제 (Single)' })
  async deleteImage(@Body() data: DeleteEditorImageInput): Promise<boolean> {
    if (!process.env.BLOB_EDITOR_CONTAINER || !process.env.BLOB_BASE_URL) {
      throw new ForbiddenException('UploadController.deleteImage: blob container name not found');
    }
    if (!data || !data.fileUrl.startsWith(process.env.BLOB_BASE_URL)) {
      throw new BadRequestException('UploadController.deleteImage: data must be our own blob');
    }

    await this.blobSvc.deleteBlobAsync(process.env.BLOB_EDITOR_CONTAINER, getFileNameFromURL(data.fileUrl));

    return true;
  }

  @Delete('editor/images')
  @ApiOperation({ summary: 'Blob 에서 에디터 내부의 이미지 삭제 (Multiple)' })
  async deleteImages(@Body() data: DeleteEditorImagesInput): Promise<boolean> {
    if (!process.env.BLOB_EDITOR_CONTAINER || !process.env.BLOB_BASE_URL) {
      throw new ForbiddenException('UploadController.deleteImages: blob container name not found');
    }
    if (
      data.fileUrls.length === 0 ||
      // @ts-ignore; NOTE: Invalid type error
      data.fileUrls.filter((url) => !url.startsWith(process.env.BLOB_BASE_URL)).length > 0
    ) {
      throw new BadRequestException('UploadController.deleteImages: data must be fileName not url');
    }

    await this.blobSvc.deleteBlobsAsync(process.env.BLOB_EDITOR_CONTAINER, getFileNamesFromURLs(data.fileUrls));

    return true;
  }

  @Delete('popup')
  @ApiOperation({ summary: 'Blob 에서 팝업 이미지 삭제 (Single)' })
  async deletePopup(@Body() data: DeletePopupImageInput): Promise<boolean> {
    if (!process.env.BLOB_POPUP_CONTAINER || !process.env.BLOB_BASE_URL) {
      throw new ForbiddenException('UploadController.deletePopup: blob container name not found');
    }
    if (!data || !data.fileUrl.startsWith(process.env.BLOB_BASE_URL)) {
      throw new BadRequestException('UploadController.deletePopup: data must be our own blob');
    }

    await this.blobSvc.deleteBlobAsync(process.env.BLOB_POPUP_CONTAINER, getFileNameFromURL(data.fileUrl));

    return true;
  }

  @Post('attachment')
  @ApiConsumes('multipart/form-data')
  @ApiFile('file')
  @ApiOperation({ summary: 'Blob 에 게시판 첨부파일 업로드 (Single)' })
  async uploadAttachment(@Req() req: FastifyRequest): Promise<string> {
    if (!process.env.BLOB_ATTACHMENT_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadAttachment: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadAttachment: Reqeust is not multipart');
    }

    const uploadeFile = await req.file();
    if (!uploadeFile) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, uploadeFile);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }

    return result.blobUrl;
  }

  @Post('editor/image')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에 에디터 내부의 이미지 업로드 (Single)' })
  async uploadImage(@Req() req: FastifyRequest): Promise<string> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImage: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadImage: Reqeust is not multipart');
    }

    const uploadedImage = await req.file();
    if (!uploadedImage) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadImage: Uploading file was failed');
    }

    return result.blobUrl;
  }

  @Post('editor/images')
  @ApiConsumes('multipart/form-data')
  @ApiFiles('images')
  @ApiOperation({ summary: 'Blob 에에디터 내부의 이미지 업로드 (Multiple)' })
  async uploadImages(@Req() req: FastifyRequest): Promise<string[]> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImages: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadImages: Reqeust is not multipart');
    }

    // NOTE: This is not error. this is in official docs with `fasitfy-multipart`
    const uploadedImages = await req.files();
    const results = await this.blobSvc.uploadBlobsAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedImages);
    if (!results) {
      throw new NotAcceptableException('UploadController.uploadImages: Uploading files was failed');
    }

    return results.map((r) => r.blobUrl);
  }

  @Post('popup')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에 에디터 내부의 이미지 업로드 (Single)' })
  async uploadPopup(@Req() req: FastifyRequest): Promise<string> {
    if (!process.env.BLOB_POPUP_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadPopup: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadPopup: Reqeust is not multipart');
    }

    const uploadedImage = await req.file();
    if (!uploadedImage) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_POPUP_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadPopup: Uploading file was failed');
    }

    return result.blobUrl;
  }

  @Post('attachment/test')
  @ApiConsumes('multipart/form-data')
  @ApiFile('file')
  @ApiOperation({ summary: 'Blob 에 게시판 첨부파일 업로드 (Single)' })
  async uploadAttachmentTest(@Req() req: FastifyRequest): Promise<UploadFileDto> {
    if (!process.env.BLOB_ATTACHMENT_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadAttachmentTest: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadAttachmentTest: Reqeust is not multipart');
    }

    const uploadeFile = await req.file();
    if (!uploadeFile) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_ATTACHMENT_CONTAINER, uploadeFile);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadAttachmentTest: Uploading file was failed');
    }

    return {
      link: result.blobUrl,
      name: uploadeFile.filename,
    } as UploadFileDto;
  }

  @Post('thumbnail/board/test')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에 게시글 썸네일 이미지 업로드 (Single)' })
  async uploadThumbnailBoardTest(@Req() req: FastifyRequest): Promise<UploadFileDto> {
    if (!process.env.BLOB_BOARD_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadThumbnailBoardTest: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadThumbnailBoardTest: Reqeust is not multipart');
    }

    const uploadedImage = await req.file();
    if (!uploadedImage) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_BOARD_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadThumbnailBoardTest: Uploading file was failed');
    }

    return {
      link: result.blobUrl,
      name: uploadedImage.filename,
    } as UploadFileDto;
  }

  @Post('editor/image/test')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에 에디터 내부의 이미지 업로드 (Single)' })
  async uploadImageTest(@Req() req: FastifyRequest): Promise<UploadFileDto> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadImage: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadImage: Reqeust is not multipart');
    }

    const uploadedImage = await req.file();
    if (!uploadedImage) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadImage: Uploading file was failed');
    }

    return {
      link: result.blobUrl,
      name: uploadedImage.filename,
    } as UploadFileDto;
  }

  @Post('editor/video/test')
  @ApiConsumes('multipart/form-data')
  @ApiFile('video')
  @ApiOperation({ summary: 'Blob 에 에디터 내부의 동영상 업로드 (Single)' })
  async uploadVideoTest(@Req() req: FastifyRequest): Promise<UploadFileDto> {
    if (!process.env.BLOB_EDITOR_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadVideo: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadVideo: Reqeust is not multipart');
    }

    const uploadedVideo = await req.file();
    if (!uploadedVideo) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_EDITOR_CONTAINER, uploadedVideo);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadVideo: Uploading file was failed');
    }

    return {
      link: result.blobUrl,
      name: uploadedVideo.filename,
    } as UploadFileDto;
  }

  @Post('popup/test')
  @ApiConsumes('multipart/form-data')
  @ApiFile('image')
  @ApiOperation({ summary: 'Blob 에 에디터 내부의 이미지 업로드 (Single)' })
  async uploadPopupTest(@Req() req: FastifyRequest): Promise<UploadFileDto> {
    if (!process.env.BLOB_POPUP_CONTAINER) {
      throw new ForbiddenException('UploadController.uploadPopup: blob container name not found');
    }
    if (!req.isMultipart) {
      throw new BadRequestException('UploadController.uploadPopup: Reqeust is not multipart');
    }

    const uploadedImage = await req.file();
    if (!uploadedImage) {
      throw new NotAcceptableException('UploadController.uploadAttachment: Uploading file was failed');
    }
    const result = await this.blobSvc.uploadBlobAsync(process.env.BLOB_POPUP_CONTAINER, uploadedImage);
    if (!result) {
      throw new NotAcceptableException('UploadController.uploadPopup: Uploading file was failed');
    }

    return {
      link: result.blobUrl,
      name: uploadedImage.filename,
    } as UploadFileDto;
  }
}
