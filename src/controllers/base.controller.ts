import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { checkHoliday } from '@/utils';

@Controller({
  path: 'base',
  version: '2',
})
@ApiTags('Base')
export default class BaseController {
  @Get('check/holiday')
  @ApiOperation({ summary: '공휴일 여부 확인' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean })
  async getCheckHoliday(): Promise<boolean> {
    const current = new Date();

    return checkHoliday(current);
  }
}
