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
  Patch,
  Post,
  Put,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CheckPasswordInput,
  DeleteMemberInput,
  FindIdInput,
  FindPasswordInput,
  MemberDetailDto,
  MemberPreviewDto,
  PaginatedItemsViewModel,
  PatchMemberInput,
  SignInInput,
  SignOutInput,
  SignUpInput,
  UpdateRankInput,
  UpdateVisitInput,
  UpdateMemberInput,
} from '../dtosOld';
import { UserEntity } from '../entities';
import { toUserDetail, toUserPreview, toUsersPreview } from '../extensions';
import { UserRepository } from '../repositories';
import { MemLoginRepository, SMSSendRepository } from '../repositoriesOld';
import { MemLoginEntity, SMSSendEntity } from '../entitiesOld';
import { Cafe24SMSService } from '../shared/services';

@Controller({
  path: 'Members',
  version: '2',
})
@ApiTags('Members')
export default class MembersController {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly memLoginRepo: MemLoginRepository,
    private readonly smsRepo: SMSSendRepository,
    private readonly smsSvc: Cafe24SMSService,
  ) {}

  @Get('seq/:seq')
  @ApiOperation({ summary: '특정 유저 데이터 불러오기 by seq' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto })
  async getMemberBySeqAsync(@Param('seq') seq: number): Promise<MemberDetailDto> {
    const user = await this.userRepo.findByIdAsync(seq);
    if (!user) {
      throw new NotFoundException('MembersController.getMemberBySeqAsync: 해당 유저를 찾을 수 없습니다.');
    }

    return toUserDetail(user);
  }

  @Get('single/id/:id')
  @ApiOperation({ summary: 'id 컬럼과 값이 일치하는 데이터 불러오기 (Single)' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto })
  async getMemberByIdAsync(@Param('id') id: string): Promise<MemberDetailDto> {
    const user = await this.userRepo.findByUsernameAsync(id);
    if (!user) {
      throw new NotFoundException('MembersContoller.getMemberByIdAsync: Member Not Found');
    }

    return toUserDetail(user);
  }

  @Get('multiple/hp/:hp')
  @ApiOperation({ summary: 'hp 컬럼과 값이 일치하는 데이터 불러오기' })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getMemberByHPAsync(@Param('hp') hp: string): Promise<MemberPreviewDto[]> {
    const users = await this.userRepo.findMultipleByPhoneNumberAsync(hp);

    return toUsersPreview(users);
  }

  @Get('active')
  @ApiOperation({ summary: '사용중인 유저 데이터 불러오기 (관리자, 매니저, 일반유저)' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllActiveMembersAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findActiveAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('admin')
  @ApiOperation({ summary: '관리자 유저 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllAdminMembersAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findAdminAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('user')
  @ApiOperation({ summary: '사용중인 일반 유저 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getAllUserMembersAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findUserAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('withdrawal')
  @ApiOperation({ summary: '탈퇴 및 정지당한 유저 데이터 불러오기' })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getAllWithdrawalMembersAsync(
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findWithdrawalAsync(pageIndex * pageSize, pageSize);
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('contains/hp/type/:userType')
  @ApiOperation({ summary: 'hp 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'userType', enum: ['all', 'admin', 'withdrawal', 'member'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getMembersContainHPAsync(
    @Param('userType') userType: 'all' | 'admin' | 'withdrawal' | 'member',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findContainsByPhoneNumberAsync(
      query,
      userType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('contains/id/type/:userType')
  @ApiOperation({ summary: 'nid 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'userType', enum: ['all', 'admin', 'withdrawal', 'member'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK })
  async getMembersContainIdAsync(
    @Param('userType') userType: 'all' | 'admin' | 'withdrawal' | 'member',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findContainsByUsernameAsync(
      query,
      userType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Get('contains/name/type/:userType')
  @ApiOperation({ summary: 'name 컬럼에 query 정보를 포함하고 있는 데이터 불러오기' })
  @ApiParam({ name: 'userType', enum: ['all', 'admin', 'withdrawal', 'member'] })
  @ApiQuery({ name: 'query', type: String })
  @ApiQuery({ name: 'pageIndex', type: Number })
  @ApiQuery({ name: 'pageSize', type: Number })
  @ApiResponse({ status: HttpStatus.OK, type: [MemberPreviewDto] })
  async getMembersContainNameAsync(
    @Param('userType') userType: 'all' | 'admin' | 'withdrawal' | 'member',
    @Query('query') query: string,
    @Query('pageIndex') pageIndex = 0,
    @Query('pageSize') pageSize = 10,
  ): Promise<PaginatedItemsViewModel<MemberPreviewDto>> {
    const [users, totalItems] = await this.userRepo.findContainsByNameAsync(
      query,
      userType,
      pageIndex * pageSize,
      pageSize,
    );
    return new PaginatedItemsViewModel(pageIndex, pageSize, totalItems, toUsersPreview(users));
  }

  @Delete('')
  @ApiOperation({ summary: '특정 유저의 데이터 삭제' })
  async deleteMember(@Body() data: DeleteMemberInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('MembersController.deleteMember: 유저 삭제 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.deleteMemberc: 해당 아이디의 유저를 찾을 수 없습니다.');
    }

    await this.userRepo.deleteByEntityAsync(user);

    return true;
  }

  @Post('check/password')
  @ApiOperation({ summary: '현재 비밀번호 일치여부 확인' })
  @ApiResponse({ status: HttpStatus.OK, type: Boolean, description: '현재 비밀번호와 일치합니다.' })
  async checkPasswordAsync(@Body() data: CheckPasswordInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('MembersController.checkPasswordAsync: 식별 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.checkPasswordAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }

    return user.passwordHash === data.currentPassword;
  }

  @Post('signIn')
  @ApiOperation({ summary: '로그인' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto, description: '로그인이 완료되었습니다.' })
  async signInAsync(@Body() data: SignInInput): Promise<MemberDetailDto> {
    if (!data) {
      throw new BadRequestException('MembersController.signInAsync: 로그인 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByUsernameAsync(data.id);
    if (!user) {
      throw new NotFoundException('MembersController.signInAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }
    if (user.passwordHash !== data.password) {
      throw new UnauthorizedException('MembersController.signInAsync: 비밀번호가 올바르지 않습니다.');
    }

    const newHistory = new MemLoginEntity(user.username, true, data.userIp);
    await this.memLoginRepo.createAsync(newHistory);

    return toUserDetail(user);
  }

  @Post('signOut')
  @ApiOperation({ summary: '로그아웃' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto, description: '로그아웃이 완료되었습니다.' })
  async signOutAsync(@Body() data: SignOutInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('MembersController.signOutAsync: 로그아웃 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByUsernameAsync(data.id);
    if (!user) {
      return false;
    }

    const newHistory = new MemLoginEntity(user.username, false, data.userIp);
    await this.memLoginRepo.createAsync(newHistory);

    return true;
  }

  @Post('signUp')
  @ApiOperation({ summary: '회원가입' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto, description: '회원가입이 완료되었습니다.' })
  async signUpAsync(@Body() data: SignUpInput): Promise<MemberDetailDto> {
    if (!data) {
      throw new BadRequestException('MembersController.signUpAsync: 회원가입에 필요한 데이터를 찾을 수 없습니다.');
    }

    const newEntity = new UserEntity(
      data.id,
      data.password,
      data.name,
      data.hp,
      data.birthday,
      this.getParsedSocial(data.id)[0],
      this.getParsedSocial(data.id)[1],
      data.userType,
      data.sex === '2',
      data.email,
      data.allowNotificationsSMS,
      data.allowNotificationsEmail,
    );
    const newUser = await this.userRepo.createAsync(newEntity);

    return toUserDetail(newUser);
  }

  @Post('find/id')
  @ApiOperation({ summary: '아이디 찾기 (인증번호 보내기 포함)' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: Boolean,
    description: '해당 번호로 아이디 정보가 전송되었습니다.',
  })
  async findIdAsync(@Body() data: FindIdInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('MembersController.findIdAsync: input 데이터를 찾을 수 없습니다.');
    }

    const users = await this.userRepo.findMultipleByNameAndPhoneNumberAsync(data.name, data.hp);
    if (users.length < 1) {
      throw new NotFoundException('MembersController.findIdAsync: 해당 유저정보를 찾을 수 없습니다.');
    }

    users.forEach(async (user): Promise<void> => {
      const smsMessage = this.getFindIdMessage(user);
      const remainingCount = await this.smsSvc.sendSMSAsync(data.hp, smsMessage);
      if (remainingCount) {
        const newEntity = new SMSSendEntity(
          '아이디 찾기',
          data.name,
          data.hp,
          process.env.CAFE24_SMS_FROM ?? '',
          smsMessage,
        );
        await this.smsRepo.createAsync(newEntity);
      }
    });

    return true;
  }

  @Post('find/password')
  @ApiOperation({ summary: '비밀번호 찾기 (임시 비밀번호 보내기 포함)' })
  @ApiResponse({
    status: HttpStatus.OK,
    type: Boolean,
    description: '해당 번호로 임시 비밀번호가 전송되었습니다.',
  })
  async findPasswordAsync(@Body() data: FindPasswordInput): Promise<boolean> {
    if (!data) {
      throw new BadRequestException('MembersController.findPasswordAsync: input 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByUsernameAndNameAndPhoneNumberAsync(data.id, data.name, data.hp);
    if (!user) {
      throw new NotFoundException('MembersController.findIdAsync: 해당 유저정보를 찾을 수 없습니다.');
    }

    const newPassword = user.resetPassword();
    await this.userRepo.updateAsync(user);

    const smsMessage = `[청맥병원] 회원님의 임시 비밀번호는 ${newPassword} 입니다!`;
    const remainingCount = await this.smsSvc.sendSMSAsync(data.hp, smsMessage);
    if (remainingCount) {
      const newEntity = new SMSSendEntity(
        '비밀번호 찾기',
        data.name,
        data.hp,
        process.env.CAFE24_SMS_FROM ?? '',
        smsMessage,
      );
      await this.smsRepo.createAsync(newEntity);
    }

    return true;
  }

  @Patch('')
  @ApiOperation({ summary: '특정 유저 데이터의 특정 데이터 업데이트' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto, description: '해당 유저의 정보가 수정되었습니다.' })
  async patchMemberAsync(@Body() data: PatchMemberInput): Promise<MemberDetailDto> {
    if (!data) {
      throw new BadRequestException('MembersController.patchMemberAsync: 유저 수정 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.patchMemberAsync: 해당 유저를 찾을 수 없습니다.');
    }
    if (data.currentPassword && data.currentPassword !== '' && data.currentPassword !== user.passwordHash) {
      throw new ForbiddenException('MembersController.patchMemberAsync: 현재 비밀번호와 일치하지 않습니다.');
    }

    user.patchInfo(
      data.email,
      data.birthday,
      data.newPassword,
      data.allowNotificationsSMS,
      data.allowNotificationsEmail,
    );
    await this.userRepo.updateAsync(user);

    return toUserDetail(user);
  }

  @Put('')
  @ApiOperation({ summary: '특정 유저 데이터 수정' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberDetailDto, description: '해당 유저의 정보가 수정되었습니다.' })
  async updateMemberAsync(@Body() data: UpdateMemberInput): Promise<MemberDetailDto> {
    if (!data) {
      throw new BadRequestException('MembersController.updateMemberAsync: 유저 수정 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.updateMemberAsync: 해당 유저를 찾을 수 없습니다.');
    }

    user.updateInfo(
      data.userType,
      data.name,
      data.sex === '2',
      data.birthday,
      data.newPassword,
      data.allowNotificationsSMS,
      data.allowNotificationsEmail,
      data.email,
      data.hp,
    );
    await this.userRepo.updateAsync(user);

    return toUserDetail(user);
  }

  @Put('rank')
  @ApiOperation({ summary: '특정 유저의 랭크타입 변경' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberPreviewDto, description: '랭크 타입이 변경되었습니다.' })
  async updateRankAsync(@Body() data: UpdateRankInput): Promise<MemberDetailDto> {
    if (!data) {
      throw new BadRequestException('MembersController.updateRankAsync: 렝크변경 데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.updateRankAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }
    user.setUserRank(data.userType);

    await this.userRepo.updateAsync(user);

    return toUserDetail(user);
  }

  @Put('visit')
  @ApiOperation({ summary: '특정 유저의 방문 카운트 증가' })
  @ApiResponse({ status: HttpStatus.OK, type: MemberPreviewDto, description: '카운트가 증가해했습니다.' })
  async updateVisitAsync(@Body() data: UpdateVisitInput): Promise<MemberPreviewDto> {
    if (!data) {
      throw new BadRequestException('MembersController.updateVisitAsync:  데이터를 찾을 수 없습니다.');
    }

    const user = await this.userRepo.findByIdAsync(data.seq);
    if (!user) {
      throw new NotFoundException('MembersController.updateVisitAsync: 해당 아이디의 유저를 찾을 수 없습니다.');
    }

    user.updateSignInedAt();
    await this.userRepo.updateAsync(user);
    // Deprecated: 이제 사용되지 않음

    return toUserPreview(user);
  }

  private getParsedSocial = (username: string): [0 | 1 | 2, string | undefined] => {
    if (username.startsWith('naver_')) {
      return [1, username.split('_')[1]];
    }
    if (username.startsWith('kakao_')) {
      return [2, username.split('_')[1]];
    }

    return [0, undefined];
  };

  private getFindIdMessage = (member: UserEntity): string => {
    if (member.username.startsWith('naver_')) {
      return '[청맥병원] 네이버 계정으로 가입된 아이디가 있습니다';
    }
    if (member.username.startsWith('kakao_')) {
      return '[청맥병원] 카카오 계정으로 가입된 아이디가 있습니다';
    }

    return `[청맥병원] 회원님의 아이디는 ${member.id} 입니다!`;
  };
}
