import { Inject, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class HealthService {
  constructor(
    @Inject(PrismaService) private readonly prisma: Pick<PrismaService, 'checkConnection'>,
  ) {}

  ping(): string {
    return 'ok';
  }

  async status(): Promise<{ status: 'ok'; database: 'up' }> {
    try {
      await this.prisma.checkConnection();
      return { status: 'ok', database: 'up' };
    } catch {
      throw new ServiceUnavailableException('Database unavailable');
    }
  }
}
