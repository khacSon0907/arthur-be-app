import assert from 'node:assert/strict';
import test from 'node:test';
import { HealthService } from '../src/modules/health/health.service.js';

test('ping returns ok', () => {
  assert.equal(new HealthService({ checkConnection: async () => {} }).ping(), 'ok');
});

test('health returns server status when database responds', async () => {
  const service = new HealthService({ checkConnection: async () => {} });
  assert.deepEqual(await service.status(), { status: 'ok', database: 'up' });
});

test('health reports unavailable when database fails', async () => {
  const service = new HealthService({
    checkConnection: async () => {
      throw new Error('unavailable');
    },
  });
  await assert.rejects(service.status(), /Database unavailable/);
});
