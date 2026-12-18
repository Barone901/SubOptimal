const { randomBytes } = require('node:crypto');
const { mkdirSync, mkdtempSync } = require('node:fs');
const { join } = require('node:path');

if (!process.env.CC_QA_ADMIN_PASSWORD) {
  throw new Error('Set CC_QA_ADMIN_PASSWORD before starting the tests.');
}

const dataDir = join(__dirname, '..', '.qa', 'databases');
mkdirSync(dataDir, { recursive: true });

Object.assign(process.env, {
  NODE_ENV: 'test',
  AUTH_MODE: 'local',
  ADMIN_USER: 'zts_admin',
  ADMIN_PASSWORD: process.env.CC_QA_ADMIN_PASSWORD,
  SESSION_SECRET: randomBytes(32).toString('hex'),
  DB_PATH: join(mkdtempSync(join(dataDir, 'run-')), 'clockclock.db'),
});

require('../../server.js');
