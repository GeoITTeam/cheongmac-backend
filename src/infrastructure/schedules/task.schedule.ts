import DayJS from 'dayjs';
import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { StoryRepository, VerificationPhoneRepository } from '@/repositories';

@Injectable()
export class TasksSchedule {
  constructor(
    private readonly storyRepo: StoryRepository,
    private readonly verifyingRepo: VerificationPhoneRepository,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_1AM, {
    name: 'checkBoardNew',
    timeZone: 'Asia/Seoul',
  })
  async checkExpiredNewJob(): Promise<void> {
    const [stories, _] = await this.storyRepo.findExpiredNewAsync();
    stories.forEach((story) => {
      story.updateNewState(false);
    });

    await this.storyRepo.updateMultipleAsync(stories);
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
