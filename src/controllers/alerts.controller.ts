import { BadRequestException, Body, Controller, Get, HttpStatus, NotFoundException, Put, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AlertCounselPreviewDto, UpdateAlertCounselCheckInput } from '../dtos';
import { PaginatedItemsViewModel } from '../dtosOld';
import { toAlertsCounselPreview } from '../extensions';
import { CounselAlertRepository } from '../repositories';

@Controller({
  path: 'alerts',
  version: '2',
})
@ApiTags('alerts')
export default class AlertsController {
  constructor(private readonly alertCounselRepo: CounselAlertRepository) {}

  @Get('counsel/paginated')
  @ApiOperation({ summary: '상담 알림 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getAlertsAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<AlertCounselPreviewDto>> {
    const [alerts, totalItems] = await this.alertCounselRepo.findPaginatedAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toAlertsCounselPreview(alerts));
  }

  @Put('counsel/check')
  @ApiOperation({ summary: '상담 알림 데이터 확인여부 확인으로 변경' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '해당 알림이 확인상태가 되었습니다.' })
  async updateAlertAsync(@Body() data: UpdateAlertCounselCheckInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('AlertsController.updateAlertAsync: 게시글 수정 데이터를 찾을 수 없습니다.');
    }

    const alert = await this.alertCounselRepo.findByIdAsync(data.id);
    if (!alert) {
      throw new NotFoundException('AlertsController.updateAlertAsync: 해당 알림을 찾을 수 없습니다.');
    }

    alert.setChecked(true);
    await this.alertCounselRepo.updateAsync(alert);

    return true;
  }
}
