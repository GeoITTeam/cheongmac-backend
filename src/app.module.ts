import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {
  BoardsController,
  CategoriesController,
  CompaniesController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
} from './controllers';
import {
  BoardEntity,
  CategoryEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  SetCompnayEntity,
  SMSSendEntity,
} from './entities';
import {
  BoardRepository,
  CategoryRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  SetCompnayRepository,
  SMSSendRepository,
} from './repositories';

const allControllers = [
  BoardsController,
  CategoriesController,
  CompaniesController,
  MembersController,
  NotificationsController,
  PopupsController,
  ReservationsController,
];
const allEntities = [
  BoardEntity,
  CategoryEntity,
  MemberEntity,
  MemLoginEntity,
  PopupEntity,
  ReserveCounselEntity,
  ReserveEntity,
  SetCompnayEntity,
  SMSSendEntity,
];
const allRepositories = [
  BoardRepository,
  CategoryRepository,
  MemberRepository,
  MemLoginRepository,
  PopupRepository,
  ReserveCounselRepository,
  ReserveRepository,
  SetCompnayRepository,
  SMSSendRepository,
];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'mysql',
      port: process.env.DB_PORT as unknown as number,
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      entities: ['dist/**/*.entity{.ts,.js}'],
      ssl: true,
    }),
    TypeOrmModule.forFeature([...allEntities]),
  ],
  controllers: [AppController, ...allControllers],
  providers: [AppService, ...allRepositories],
})
export class AppModule {}
