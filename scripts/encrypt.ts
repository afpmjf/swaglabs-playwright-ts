/**
 * Encrypts a value with SECRET_KEY so it can be stored in data/environments.ts.
 *
 * Usage: npm run encrypt -- "value-to-encrypt"
 */
import 'dotenv/config';
import { encrypt } from '../config/encryption';

const value = process.argv[2];
const secret = process.env.SECRET_KEY;

if (!value || !secret) {
  console.error('Usage: SECRET_KEY=... npm run encrypt -- "value-to-encrypt"');
  process.exit(1);
}

console.log(encrypt(value, secret));
