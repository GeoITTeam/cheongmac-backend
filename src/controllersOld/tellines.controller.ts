import { BadRequestException, Body, Controller, Get, HttpStatus, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TelLinePreviewDto, UpdateTelLinesInput } from '../dtosOld';
import { TelLineEntity } from '../entitiesOld';
import { toTelLinesPreview } from '../extensionsOld';
import { TelLineRepositoryOld } from '../repositoriesOld';

@Controller({
  path: 'TelLines',
  version: '1',
})
@ApiTags('TelLines')
export default class TelLinesController {
  constructor(private readonly telRepo: TelLineRepositoryOld) {}

  @Get('all')
  @ApiOperation({ summary: '온라인상담 알림 수신 전화번호 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [TelLinePreviewDto] })
  async getTelLinesAsync(): Promise<TelLinePreviewDto[]> {
    const lines = await this.telRepo.findAllAsync();

    return toTelLinesPreview(lines);
  }

  @Get('online')
  @ApiOperation({ summary: '온라인상담 알림 수신 전화번호 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [TelLinePreviewDto] })
  async getTelLinesByOnlineAsync(): Promise<TelLinePreviewDto[]> {
    const lines = await this.telRepo.findByOnlineAsync();

    return toTelLinesPreview(lines);
  }

  @Get('tel')
  @ApiOperation({ summary: '전화상담 알림 수신 전화번호 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [TelLinePreviewDto] })
  async getTelLinesByTelAsync(): Promise<TelLinePreviewDto[]> {
    const lines = await this.telRepo.findByTelAsync();

    return toTelLinesPreview(lines);
  }

  @Put('')
  @ApiOperation({ summary: '알림 수신 전화번호 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '전화번호 데이터가 변경되었습니다.' })
  async updateTelLinesAsync(@Body() data: UpdateTelLinesInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException(
        'CompaniesController.updateTelLinesAsync: 전화번호 변경 데이터를 찾을 수 없습니다.',
      );
    }

    await this.telRepo.clearAsync();

    if (data.lines.length < 1) {
      return false;
    }

    for await (const line of data.lines) {
      const newEntity = new TelLineEntity(line.name, line.tel, line.receiveOnline, line.receiveTel);
      await this.telRepo.createAsync(newEntity);
    }

    return true;
  }
}
