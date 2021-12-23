import DayJS from 'dayjs';
import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { VerificationPhoneRepository } from '@/repositories';
import { BoardRepositoryOld } from '@/repositoriesOld';

@Injectable()
export class TasksSchedule {
  constructor(
    private readonly boardRepo: BoardRepositoryOld,
    private readonly verifyingRepo: VerificationPhoneRepository,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_1AM, {
    name: 'checkBoardNew',
    timeZone: 'Asia/Seoul',
  })
  async checkExpiredNewJob(): Promise<void> {
    const boards = await this.boardRepo.findExpiredNewAsync();
    boards.forEach((board) => {
      board.updateNewState();
    });

    await this.boardRepo.updateMultipleAsync(boards);
  }

  @Cron(CronExpression.EVERY_5_MINUTES, {
    name: 'checkExpiredVerifyingCode',
    timeZone: 'Asia/Seoul',
  })
  async checkExpiredVerificationCode(): Promise<void> {
    const verifications = await this.verifyingRepo.findAllAsync();
    const expiredSeqList: number[] = [];
    verifications.forEach((v) => {
      if (DayJS(v.createdAt).add(5, 'minutes') < DayJS()) {
        expiredSeqList.push(v.id);
      }
    });

    await this.verifyingRepo.deleteByIdsAsync(expiredSeqList);
  }
}
