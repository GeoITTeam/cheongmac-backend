import { Controller, Get } from '@nestjs/common';
import { HealthCheckResult, HealthCheckService, HttpHealthIndicator, HealthCheck } from '@nestjs/terminus';

@Controller('health')
export default class HealthController {
  constructor(private readonly health: HealthCheckService, private readonly http: HttpHealthIndicator) {}

  @Get()
  @HealthCheck()
  async check(): Promise<HealthCheckResult> {
    console.log('Health Test');
    return await this.health.check([() => this.http.pingCheck('main', 'https://cheongmacbackend.azurewebsites.net')]);
  }
}
