import { Global, HttpModule, Module } from '@nestjs/common';
import { BlobService } from './services';

const providers = [BlobService];

@Global()
@Module({
  providers,
  imports: [HttpModule],
  exports: [...providers, HttpModule],
})
export default class SharedModule {}
