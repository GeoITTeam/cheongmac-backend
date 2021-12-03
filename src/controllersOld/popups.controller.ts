import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiQuery } from '@nestjs/swagger';
import {
  CreatePopupInput,
  DeletePopupInput,
  PaginatedItemsViewModel,
  PopupDetailDto,
  PopupPreviewDto,
  UpdatePopupInput,
  UpdatePopupActiveInput,
} from '../dtosOld';
import { PopupEntity } from '../entitiesOld';
import { toPopupDetail, toPopupPreview, toPopupsPreview } from '../extensionsOld';
import { PopupRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Popups',
  version: '1',
})
@ApiTags('Popups')
export default class PopupsController {
  constructor(private readonly popupRepo: PopupRepositoryOld) {}

  @Get('')
  @ApiOperation({ summary: '모든 팝업 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [PopupPreviewDto] })
  async getAllPopupsAsync(): Promise<PopupPreviewDto[]> {
    const popups = await this.popupRepo.findAllAsync();
    return toPopupsPreview(popups);
  }

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 팝업 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: PopupDetailDto })
  async getPopupBySeqAsync(@Param('seq') seq: number): Promise<PopupDetailDto> {
    const popup = await this.popupRepo.findBySeqAsync(seq);
    if (!popup) {
      throw new NotFoundException('PopupsController.getPopupBySeqAsync: 해당 팝업을 찾을 수 없습니다.');
    }

    return toPopupDetail(popup);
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
    const [popups, totalItems] = await this.popupRepo.findPaginaedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toPopupsPreview(popups));
  }

  @Post('')
  @ApiOperation({ summary: '팝업 등록' })
  @ApiResponse({ status: HttpStatus.OK, type: PopupPreviewDto, description: '새로운 팝업이 등록되었습니다.' })
  async createPopupAsync(@Body() data: CreatePopupInput): Promise<PopupPreviewDto> {
    if (!data) {
      throw new BadRequestException('PopupsController.createPopupAsync: 팝업생성 데이터를 찾을 수 없습니다.');
    }
    const currentActives = await this.popupRepo.findActiveAsync();
    if (currentActives.length > 2) {
      throw new ForbiddenException('PopupsController.createPopupAsync: 이미 3개의 팝업이 활성화 되어 있습니다.');
    }

    const newEntity = new PopupEntity(data.title, data.imageUrl, data.attfileLink, data.subject, data.slidetime);
    const newPopup = await this.popupRepo.createAsync(newEntity);

    return toPopupPreview(newPopup);
  }

  @Put('')
  @ApiOperation({ summary: '팝업 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: PopupDetailDto, description: '해당 팝업이 수정되었습니다.' })
  async updatePopupAsync(@Body() data: UpdatePopupInput): Promise<PopupDetailDto> {
    if (!data) {
      throw new BadRequestException('PopupsController.updatePopupAsync: 팝업 수정 데이터를 찾을 수 없습니다.');
    }

    const popup = await this.popupRepo.findBySeqAsync(data.seq);
    if (!popup) {
      throw new NotFoundException('PopupsController.updatePopupAsync: 해당 팝업을 찾을 수 없습니다.');
    }

    popup.updateInfo(data.title, data.imageUrl, data.slidetime, data.attfileLink, data.subject);
    await this.popupRepo.updateAsync(popup);

    return toPopupDetail(popup);
  }

  @Put('active')
  @ApiOperation({ summary: '팝업 활성화 여부 수정' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: PopupDetailDto,
    description: '해당 팝업의 활성화 여부가 변경되었습니다.',
  })
  async updatePopupActiveAsync(@Body() data: UpdatePopupActiveInput): Promise<PopupDetailDto> {
    if (!data) {
      throw new BadRequestException('PopupsController.updatePopupActiveAsync: 팝업 수정 데이터를 찾을 수 없습니다.');
    }
    const currentActives = await this.popupRepo.findActiveAsync();
    if (data.isActive && currentActives.length > 2) {
      throw new ForbiddenException('PopupsController.updatePopupActiveAsync: 이미 3개의 팝업이 활성화 되어 있습니다.');
    }

    const popup = await this.popupRepo.findBySeqAsync(data.seq);
    if (!popup) {
      throw new NotFoundException('PopupsController.updatePopupActiveAsync: 해당 팝업을 찾을 수 없습니다.');
    }

    popup.updateActive(data.isActive);
    await this.popupRepo.updateAsync(popup);

    return toPopupDetail(popup);
  }

  @Delete('')
  @ApiOperation({ summary: '게시글 삭제' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 팝업이 삭제되었습니다.' })
  async deletePopupAsync(@Body() data: DeletePopupInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('PopupsController.deletePopupAsync: 팝업삭제 데이터를 찾을 수 없습니다.');
    }

    const popup = await this.popupRepo.findBySeqAsync(data.seq);
    if (!popup) {
      throw new NotFoundException('PopupsController.deletePopupAsync: 해당 팝업을 찾을 수 없습니다.');
    }

    await this.popupRepo.deleteByEntityAsync(popup);

    return true;
  }
}
