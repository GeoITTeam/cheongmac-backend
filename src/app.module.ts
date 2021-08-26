import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksSchedule } from './infrastructure/schedules';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  AlertsController,
  AnalyticsController,
  BoardsController,
  CategoriesController,
  CompaniesController,
  CounselsController,
  DraftsController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
  SchedulesController,
  TelLinesController,
  TestController,
  UploadController,
} from './controllers';
import {
  AlertEntity,
  BizTalkAlimTalkEntity,
  BoardDraftEntity,
  BoardEntity,
  BoardTempEntity,
  CategoryEntity,
  LikeEntity,
  LogEntranceEntity,
  LogEntrancePowerEntity,
  LogRecommendationEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  ScheduleEventEntity,
  SetCompnayEntity,
  SMSSendEntity,
  TelLineEntity,
} from './entities';
import {
  AlertRepository,
  BizTalkAlimTalkRepository,
  BoardDraftRepository,
  BoardRepository,
  BoardTempRepository,
  CategoryRepository,
  LikeRepository,
  LogEntranceRepository,
  LogEntrancePowerRepository,
  LogRecommendationRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  ScheduleEventRepository,
  SetCompnayRepository,
  SMSSendRepository,
  TelLineRepository,
} from './repositories';
import SharedModule from './shared/shared.module';

const allControllers = [
  AlertsController,
  AnalyticsController,
  BoardsController,
  CategoriesController,
  CompaniesController,
  CounselsController,
  DraftsController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
  SchedulesController,
  TelLinesController,
  TestController,
  UploadController,
];
const allEntities = [
  AlertEntity,
  BizTalkAlimTalkEntity,
  BoardDraftEntity,
  BoardEntity,
  BoardTempEntity,
  CategoryEntity,
  LikeEntity,
  LogEntranceEntity,
  LogEntrancePowerEntity,
  LogRecommendationEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  ScheduleEventEntity,
  SetCompnayEntity,
  SMSSendEntity,
  TelLineEntity,
];
const allRepositories = [
  AlertRepository,
  BizTalkAlimTalkRepository,
  BoardDraftRepository,
  BoardRepository,
  BoardTempRepository,
  CategoryRepository,
  LikeRepository,
  LogEntranceRepository,
  LogEntrancePowerRepository,
  LogRecommendationRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  ScheduleEventRepository,
  SetCompnayRepository,
  SMSSendRepository,
  TelLineRepository,
];

const allSchedules = [TasksSchedule];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: process.env.DB_HOST,
      port: process.env.DB_PORT as unknown as number,
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      entities: ['dist/**/*.entity{.ts,.js}'],
      ssl: process.env.NODE_ENV === 'development' ? {} : false,
    }),
    TypeOrmModule.forFeature([...allEntities]),
    ScheduleModule.forRoot(),
    SharedModule,
  ],
  controllers: [AppController, ...allControllers],
  providers: [AppService, ...allRepositories, ...allSchedules],
})
export class AppModule {}
