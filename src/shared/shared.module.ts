import { Global, Module } from '@nestjs/common';
import { BiztalkService, BlobService, Cafe24SMSService, IPLoopUpService, PusherService } from './services';

const providers = [BiztalkService, BlobService, Cafe24SMSService, IPLoopUpService, PusherService];

@Global()
@Module({
  providers,
  exports: [...providers],
})
export default class SharedModule {}
