import { Controller, Get, Header, Inject } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { HealthService } from './health.service.js';

@ApiTags('health')
@Controller()
export class HealthController {
  constructor(@Inject(HealthService) private readonly health: HealthService) {}

  @Get('ping')
  @Header('Content-Type', 'text/plain; charset=utf-8')
  @ApiOkResponse({ description: 'Ping response', type: String })
  ping(): string {
    return this.health.ping();
  }

  @Get('health')
  @ApiOkResponse({ description: 'Server status' })
  status(): Promise<{ status: 'ok'; database: 'up' }> {
    return this.health.status();
  }
}
