import { FastifyReply } from 'fastify';
import { BadRequestException, Controller, Get, Response, StreamableFile } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BlobService } from '../shared/services';

@Controller({
  path: 'download',
  version: '2',
})
@ApiTags('Download')
export default class DownloadController {
  constructor(private readonly blobSvc: BlobService) {}

  @Get('test/read/video')
  async getVideoStreamingFromBlob(@Response({ passthrough: true }) res: FastifyReply): Promise<StreamableFile> {
    const readable = await this.blobSvc.downloadBlobStreamingAsync('board', '1647396249338_video_care_interview_8.mp4');
    if (!readable) {
      throw new BadRequestException('Test');
    }

    res.header('Content-Type', 'video/mp4');
    res.header('Content-Length', readable.length);
    res.header('Content-Disposition', 'attachment; filename="test.mp4"');

    // @ts-ignore
    return new StreamableFile(readable.stream);
  }
}
