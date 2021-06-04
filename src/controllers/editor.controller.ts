import { Body, Controller, HttpStatus, Post, Req } from '@nestjs/common';
import { ApiConsumes, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AutoSaveInput } from '@/dtos';

@Controller('Editor')
@ApiTags('Editor')
export default class EditorController {
  constructor() {}

  @Post('autoSave')
  @ApiConsumes('application/x-www-form-urlencoded')
  @ApiOperation({ summary: '게시글 임시 저장' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '게시글이 임시 저장되었습니다.' })
  async autoSaveAsync(@Body() data: AutoSaveInput): Promise<boolean> {
    console.log('Work');
    console.log(data.contents);
    console.log(data.userSeq);

    return true;
  }
}
