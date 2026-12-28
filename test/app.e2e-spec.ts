import 'reflect-metadata';
import assert from 'node:assert/strict';
import test from 'node:test';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module.js';
import { configureApplication } from '../src/app-setup.js';

test('ping and health endpoints', async () => {
  const app = await NestFactory.create(AppModule, { logger: false, abortOnError: false });
  configureApplication(app);
  await app.listen(0, '127.0.0.1');
  try {
    const base = await app.getUrl();
    const ping = await fetch(`${base}/api/v1/ping`);
    assert.equal(ping.status, 200);
    assert.equal(await ping.text(), 'ok');
    const health = await fetch(`${base}/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok', database: 'up' });
    const missing = await fetch(`${base}/api/v1/missing`);
    assert.equal(missing.status, 404);
    assert.equal(((await missing.json()) as { statusCode: number }).statusCode, 404);
  } finally {
    await app.close();
  }
});
