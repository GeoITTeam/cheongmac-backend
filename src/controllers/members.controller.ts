import CryptoJS from 'crypto-js';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpStatus,
  NotFoundException,
  Put,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { MemberPreviewDto, MemLoginPreviewDto, SignInInput, UpdateVisitInput } from '../dtos';
import { toMemberPreview, toMembersPreview, toMemLoginsPreview } from '../extensions';
import { MemberRepository, MemLoginRepository } from '../repositories';

@Controller('Members')
@ApiTags('Members')
export default class MembersController {
  constructor(private readonly memberRepo: MemberRepository, private readonly memLoginRepo: MemLoginRepository) {}

  @Get('')
  @ApiOperation({ summary: '모든 유저 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllMembersAsync(): Promise<MemberPreviewDto[]> {
    const members = await this.memberRepo.findAllAsync();
    return toMembersPreview(members);
  }

  @Get('history')
  @ApiOperation({ summary: '모든 유저 로그인 히스토리 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemLoginPreviewDto] })
  async getAllHistoriesAsync(): Promise<MemLoginPreviewDto[]> {
    const histories = await this.memLoginRepo.findAllAsync();
    return toMemLoginsPreview(histories);
  }

  @Post('signIn')
  @ApiOperation({ summary: '로그인' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberPreviewDto, description: '로그인이 완료되었습니다.' })
  async signInAsync(@Body() data: SignInInput): Promise<MemberPreviewDto> {
    if (!data) {
      throw new BadRequestException('MembersController.signInAsync: 로그인 데이터를 찾을 수 없습니다.');
    }

    const member = await this.memberRepo.findByIdAsync(data.id);
    if (!member) {
      throw new NotFoundException('MembersController.signInAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }
    if (member.passwd !== CryptoJS.MD5(data.passwd).toString()) {
      throw new UnauthorizedException('MembersController.signInAsync: 비밀번호가 올바르지 않습니다.');
    }

    return toMemberPreview(member);
  }

  @Put('visit')
  @ApiOperation({ summary: '특정 유저의 방문 카운트 증가' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberPreviewDto, description: '로그인이 완료되었습니다.' })
  async updateVisitAsync(@Body() data: UpdateVisitInput): Promise<MemberPreviewDto> {
    if (!data) {
      throw new BadRequestException('MembersController.signInAsync: 로그인 데이터를 찾을 수 없습니다.');
    }

    const member = await this.memberRepo.findByIdAsync(data.id);
    if (!member) {
      throw new NotFoundException('MembersController.signInAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }
    member.increaseVisit();

    await this.memberRepo.updateAsync(member);

    return toMemberPreview(member);
  }
}
