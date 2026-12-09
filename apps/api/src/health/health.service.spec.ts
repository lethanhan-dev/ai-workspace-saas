import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { HealthService } from './health.service.js';

describe('HealthService', () => {
  let service: HealthService;
  let prismaMock: { $queryRaw: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    prismaMock = {
      $queryRaw: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('returns ok and database connected when SELECT 1 succeeds', async () => {
    prismaMock.$queryRaw.mockResolvedValue([{ '?column?': 1 }]);

    const result = await service.check();

    expect(prismaMock.$queryRaw).toHaveBeenCalledTimes(1);
    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });

  it('returns degraded and database disconnected when query fails', async () => {
    prismaMock.$queryRaw.mockRejectedValue(new Error('Connection refused'));

    const result = await service.check();

    expect(result.status).toBe('degraded');
    expect(result.database).toBe('disconnected');
    expect(Number.isNaN(Date.parse(result.timestamp))).toBe(false);
  });
});
