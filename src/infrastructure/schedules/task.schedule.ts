import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { BoardRepository } from '@/repositories';

@Injectable()
export class TasksSchedule {
  constructor(private readonly boardRepo: BoardRepository) {}

  @Cron(CronExpression.EVERY_DAY_AT_1AM, {
    name: 'checkBoardNew',
    timeZone: 'Asia/Seoul',
  })
  async checkExpiredNewJob(): Promise<void> {
    const boards = await this.boardRepo.findExpiredNewAsync();
    boards.forEach(async (board) => {
      board.updateNewState();
    });

    await this.boardRepo.updateMultipleAsync(boards);
  }
}
