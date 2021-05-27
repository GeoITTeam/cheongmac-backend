import { BadRequestException, Body, Controller, Get, HttpStatus, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiQuery } from '@nestjs/swagger';
import { CreatePopupInput, PaginatedItemsViewModel, PopupPreviewDto } from '../dtos';
import { PopupEntity } from '../entities';
import { toPopupPreview, toPopupsPreview } from '../extensions';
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

  @Get('active')
  @ApiOperation({ summary: '현재 활성화된 팝업 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [PopupPreviewDto] })
  async getActivePopupsAsync(): Promise<PopupPreviewDto[]> {
    const popups = await this.popupRepo.findActiveAsync();
    return toPopupsPreview(popups);
  }

  @Get('paginated')
  @ApiOperation({ summary: 'Paginated 된 팝업 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getPaginatedPopupsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<PopupPreviewDto>> {
    const [popups, totalItems] = await this.popupRepo.findPaginaedAsync(pageIndex, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toPopupsPreview(popups));
  }

  @Post('')
  @ApiOperation({ summary: '팝업 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: PopupPreviewDto, description: '새로운 팝업이 등록되었습니다.' })
  async createPopupAsync(@Body() data: CreatePopupInput): Promise<PopupPreviewDto> {
    if (!data) {
      throw new BadRequestException('PopupsController.createPopipAsync: 팝업생성 데이터를 찾을 수 없습니다.');
    }

    const newEntity = new PopupEntity(data.title, data.imageUrl, data.attfileLink);
    const newPopup = await this.popupRepo.createAsync(newEntity);

    return toPopupPreview(newPopup);
  }
}
