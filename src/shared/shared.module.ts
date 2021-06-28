import { Global, HttpModule, Module } from '@nestjs/common';
import { BiztalkService, BlobService, Cafe24SMSService, PusherService } from './services';

const providers = [BiztalkService, BlobService, Cafe24SMSService, PusherService];

@Global()
@Module({
  providers,
  imports: [
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    }),
  ],
  exports: [...providers, HttpModule],
})
export default class SharedModule {}
