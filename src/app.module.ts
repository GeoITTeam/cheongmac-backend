import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TerminusModule } from '@nestjs/terminus';
import { TypeOrmModule } from '@nestjs/typeorm';
import fs from 'fs';
import { TasksSchedule } from './infrastructure/schedules';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  AlertsController,
  AnalyticsController,
  ArtistsController,
  BaseController,
  CompaniesController,
  CounselsController,
  DownloadController,
  DraftsController,
  HealthController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
  ReviewsController,
  StoriesController,
  TelLinesController,
  TestController,
  UploadController,
  VerificationsController,
  VisitorController,
  WorksController,
} from './controllers';
import { UploadControllerOld } from './controllersOld';
import {
  ArtistEntity,
  ArtistWorkEntity,
  CompanyEntity,
  CounselAlertEntity,
  CounselAnswerEntity,
  CounselAttachmentEntity,
  CounselEntity,
  CounselTelEntity,
  HomeQuestionEntity,
  PopupEntity,
  ReviewDraftEntity,
  ReviewEntity,
  ReviewLikeEntity,
  StoryAttachmentEntity,
  StoryDraftEntity,
  StoryEntity,
  TelLineEntity,
  UserEntity,
  VerificationPhoneEntity,
  VisitorEntity,
} from './entities';
import {
  AuthHistoryEntity,
  EntranceEntity,
  EntrancePowerEntity,
  NotificationAlimtalkEntity,
  NotificationSMSEntity,
  RecommendationAnswerEntity,
} from './entitiesLog';
import {
  ArtistRepository,
  ArtistWorkRepository,
  CompanyRepository,
  CounselAlertRepository,
  CounselAnswerRepository,
  CounselAttachmentRepository,
  CounselRepository,
  CounselTelRepository,
  PopupRepository,
  ReviewDraftRepository,
  ReviewLikeRepository,
  ReviewRepository,
  StoryAttachmentRepository,
  StoryDraftRepository,
  StoryRepository,
  TelLineRepository,
  UserRepository,
  VerificationPhoneRepository,
  VisitorRepository,
} from './repositories';
import {
  AuthHistoryRepository,
  EntrancePowerRepository,
  EntranceRepository,
  NotificationAlimtalkRepository,
  NotificationSMSRepository,
  RecommendationAnswerRepository,
} from './repositoriesLog';
import { BiztalkCoreService, SMSService } from './services';
import SharedModule from './shared/shared.module';
import HomeQuestionRepository from './repositories/home.question.repository';
import HomeController from '@/controllers/home.controller';

const allControllers = [
  AlertsController,
  AnalyticsController,
  ArtistsController,
  BaseController,
  CompaniesController,
  CounselsController,
  DownloadController,
  DraftsController,
  HealthController,
  HomeController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
  ReviewsController,
  StoriesController,
  TelLinesController,
  TestController,
  UploadController,
  VerificationsController,
  VisitorController,
  WorksController,
];
const allControllersOld = [UploadControllerOld];
const allEntities = [
  ArtistEntity,
  ArtistWorkEntity,
  CompanyEntity,
  CounselAlertEntity,
  CounselAnswerEntity,
  CounselAttachmentEntity,
  CounselEntity,
  CounselTelEntity,
  HomeQuestionEntity,
  PopupEntity,
  ReviewDraftEntity,
  ReviewLikeEntity,
  ReviewEntity,
  StoryAttachmentEntity,
  StoryDraftEntity,
  StoryEntity,
  TelLineEntity,
  UserEntity,
  VerificationPhoneEntity,
  VisitorEntity,
];
const allLogEntities = [
  AuthHistoryEntity,
  EntranceEntity,
  EntrancePowerEntity,
  NotificationAlimtalkEntity,
  NotificationSMSEntity,
  RecommendationAnswerEntity,
];
const allRepositories = [
  ArtistRepository,
  ArtistWorkRepository,
  CompanyRepository,
  CounselAlertRepository,
  CounselAnswerRepository,
  CounselAttachmentRepository,
  CounselRepository,
  CounselTelRepository,
  HomeQuestionRepository,
  PopupRepository,
  ReviewDraftRepository,
  ReviewLikeRepository,
  ReviewRepository,
  StoryAttachmentRepository,
  StoryDraftRepository,
  StoryRepository,
  TelLineRepository,
  UserRepository,
  VerificationPhoneRepository,
  VisitorRepository,
];
const allLogRepositories = [
  AuthHistoryRepository,
  EntranceRepository,
  EntrancePowerRepository,
  NotificationAlimtalkRepository,
  NotificationSMSRepository,
  RecommendationAnswerRepository,
];
const allServices = [BiztalkCoreService, SMSService];
const allSchedules = [TasksSchedule];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TerminusModule,
    TypeOrmModule.forRoot({
      name: 'default',
      type: 'mysql',
      host: process.env.DB_HOST,
      port: process.env.DB_PORT as unknown as number,
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      entities: ['dist/**/*.entity{.ts,.js}'],
      /* 
      ssl: {
        ca: fs.readFileSync('certs/DigiCertGlobalRootCA.crt.pem').toString(),
      },
       */
    }),
    TypeOrmModule.forFeature([...allEntities, ...allLogEntities], 'default'),
    ScheduleModule.forRoot(),
    SharedModule,
  ],
  controllers: [AppController, ...allControllersOld, ...allControllers],
  providers: [AppService, ...allRepositories, ...allLogRepositories, ...allServices, ...allSchedules],
})
export class AppModule {}
