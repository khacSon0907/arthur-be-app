import assert from 'node:assert/strict';
import test from 'node:test';
import { validateEnvironment } from '../src/config/environment.js';

const database = {
  DATABASE_URL: 'postgresql://example.invalid/db',
  DATABASE_URL_UNPOOLED: 'postgresql://example.invalid/db',
};

test('local defaults', () => {
  const config = validateEnvironment(database);
  assert.equal(config.PORT, 3000);
  assert.equal(config.FRONTEND_URLS, 'http://localhost:5173');
});

test('parses port and rejects invalid values', () => {
  assert.equal(validateEnvironment({ ...database, PORT: '4321' }).PORT, 4321);
  for (const PORT of ['abc', '0', '65536', '1.5']) {
    assert.throws(() => validateEnvironment({ ...database, PORT }), /PORT/);
  }
  assert.throws(() => validateEnvironment({ ...database, NODE_ENV: 'other' }), /NODE_ENV/);
  assert.throws(() => validateEnvironment({}), /DATABASE_URL/);
});
