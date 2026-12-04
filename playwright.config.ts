import { defineConfig, devices } from '@playwright/test';
import { config } from './data/environments';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright'],
  ],

  use: {
    baseURL: config.baseURL,
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: '**/setup/auth-setup.ts',
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      testIgnore: '**/setup/auth-setup.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/storageState.json',
        launchOptions: {
          args: [
            '--disable-features=PasswordLeakDetection',
            '--disable-save-password-bubble',
            '--disable-notifications',
            '--disable-infobars',
            '--disable-component-update',
            '--disable-background-networking',
          ],
        },
        permissions: [],
      },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      testIgnore: '**/setup/auth-setup.ts',
      use: {
        ...devices['Desktop Firefox'],
        storageState: '.auth/storageState.json',
      },
    },
  ],
});