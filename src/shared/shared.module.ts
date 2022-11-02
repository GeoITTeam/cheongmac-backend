import { HttpModule } from '@nestjs/axios';
import { Global, Module } from '@nestjs/common';
import {
  BiztalkService,
  BlobService,
  Cafe24SMSService,
  IPLoopUpService,
  NaverSMSService,
  PusherService,
} from './services';

const providers = [BiztalkService, BlobService, Cafe24SMSService, IPLoopUpService, NaverSMSService, PusherService];

@Global()
@Module({
  imports: [HttpModule],
  providers,
  exports: [...providers],
})
export default class SharedModule {}
