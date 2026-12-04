import { SECRET_KEY, ENV } from '../config/env';
import { decrypt } from '../config/encryption';

/**
 * Credentials are stored AES-256 encrypted and decrypted at runtime with SECRET_KEY.
 * Values below are the public Swag Labs demo accounts encrypted with the demo key from .env.example.
 */
const demoUsers = {
  standard: {
    username: decrypt('40ac8e89822868184651ce6ff1fc53ad:5a3b4002790da52a29894e61a9d2be9e', SECRET_KEY),
    password: decrypt('487c727490ffa5995703d0591e6386b0:00cd706359ffae00f600032c0d47e8e5', SECRET_KEY),
  },
  lockedOut: {
    username: decrypt('3ac62bf3be26231f1ebb3fdd1d5d0a01:e7898e95151355d819fe084e0b9e5d02', SECRET_KEY),
    password: decrypt('487c727490ffa5995703d0591e6386b0:00cd706359ffae00f600032c0d47e8e5', SECRET_KEY),
  },
};

const environments = {
  dev: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com/',
    users: demoUsers,
  },
  tst: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com/',
    users: demoUsers,
  },
};

function isEnvironmentKey(value: string): value is keyof typeof environments {
  return value in environments;
}

if (!isEnvironmentKey(ENV)) {
  throw new Error(
    `Environment "${ENV}" not defined. Available: ${Object.keys(environments).join(', ')}`
  );
}

export const config = environments[ENV];
