import dotenv from 'dotenv';

dotenv.config({ path: '.env' });

function getEnvValue(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Environment variable "${name}" is not defined. Copy .env.example to .env or export ${name}.`
    );
  }

  return value;
}

export const ENV = (process.env.ENV ?? 'dev').toLowerCase();

export const SECRET_KEY = getEnvValue('SECRET_KEY');
export const LOG_LEVEL = (process.env.LOG_LEVEL ?? 'info').toLowerCase();