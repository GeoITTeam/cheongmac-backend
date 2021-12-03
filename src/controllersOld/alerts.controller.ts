import { BadRequestException, Body, Controller, Get, HttpStatus, NotFoundException, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AlertPreviewDto, PaginatedItemsViewModel, UpdateAlertCheckInput } from '../dtosOld';
import { toAlertsPreview } from '../extensionsOld';
import { AlertRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'Alerts',
  version: '1',
})
@ApiTags('Alerts')
export default class AlertsController {
  constructor(private readonly alertRepo: AlertRepositoryOld) {}

  @Get('paginated')
  @ApiOperation({ summary: '알림 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getAlertsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<AlertPreviewDto>> {
    const [alerts, totalItems] = await this.alertRepo.findByDescAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toAlertsPreview(alerts));
  }

  @Put('check')
  @ApiOperation({ summary: '알림 데이터 확인여부 확인으로 변경' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 알림이 확인상태가 되었습니다.' })
  async updateAlertAsync(@Body() data: UpdateAlertCheckInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('AlertsController.updateAlertAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }

    const alert = await this.alertRepo.findBySeqAsync(data.seq);
    if (!alert) {
      throw new NotFoundException('AlertsController.updateAlertAsync: 해당 알림을 찾을 수 없습니다.');
    }

    alert.updateCheck();
    await this.alertRepo.updateAsync(alert);

    return true;
  }
}
