import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  AlertsController,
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
  UploadController,
} from './controllers';
import {
  AlertEntity,
  BizTalkAlimTalkEntity,
  BoardDraftEntity,
  BoardEntity,
  CategoryEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  ScheduleEventEntity,
  SetCompnayEntity,
  SMSSendEntity,
} from './entities';
import {
  AlertRepository,
  BizTalkAlimTalkRepository,
  BoardDraftRepository,
  BoardRepository,
  CategoryRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  ScheduleEventRepository,
  SetCompnayRepository,
  SMSSendRepository,
} from './repositories';
import SharedModule from './shared/shared.module';

const allControllers = [
  AlertsController,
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
  UploadController,
];
const allEntities = [
  AlertEntity,
  BizTalkAlimTalkEntity,
  BoardDraftEntity,
  BoardEntity,
  CategoryEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  ScheduleEventEntity,
  SetCompnayEntity,
  SMSSendEntity,
];
const allRepositories = [
  AlertRepository,
  BizTalkAlimTalkRepository,
  BoardDraftRepository,
  BoardRepository,
  CategoryRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  ScheduleEventRepository,
  SetCompnayRepository,
  SMSSendRepository,
];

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
    SharedModule,
  ],
  controllers: [AppController, ...allControllers],
  providers: [AppService, ...allRepositories],
})
export class AppModule {}
