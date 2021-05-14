import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { toPopupsPreview, PopupPreviewDto } from '../dtos';
import { PopupRepository } from '../repositories';

@Controller('Popups')
@ApiTags('Popups')
export default class PopupsController {
  constructor(private readonly popupRepo: PopupRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 팝업 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [PopupPreviewDto] })
  async getAllPopupsAsync(): Promise<PopupPreviewDto[]> {
    const popups = await this.popupRepo.getAllAsync();
    return toPopupsPreview(popups);
  }
}
