import { randomBytes } from 'node:crypto';
import { test as base, expect } from 'playwright/test';
import type { APIRequestContext, Page } from 'playwright/test';

type Account = { username: string; password: string; email: string };
type Entry = {
  customer_id: number; date: string; time_from: string; time_to: string;
  minutes: number; description: string;
};

export const test = base.extend<{
  makeAccount: () => Promise<Account>;
  account: Account;
  session: APIRequestContext;
}>({
  makeAccount: async ({ playwright, baseURL }, use) => {
    const admin = await playwright.request.newContext({ baseURL });
    try {
      const loginResult = await admin.post('/auth/login', {
        data: { username: 'zts_admin', password: process.env.CC_QA_ADMIN_PASSWORD },
      });
      expect(loginResult.status(), 'QA administrator login').toBe(200);
      await use(async () => {
        const username = `zts_${randomBytes(6).toString('hex')}`;
        const account = {
          username,
          password: randomBytes(18).toString('base64url'),
          email: `${username}@example.invalid`,
        };
        const response = await admin.post('/api/users', { data: { ...account, role: 'user' } });
        expect(response.status(), 'Create isolated test account').toBe(200);
        return account;
      });
    } finally {
      await admin.dispose();
    }
  },
  account: async ({ makeAccount }, use) => {
    await use(await makeAccount());
  },
  session: async ({ request, account }, use) => {
    const response = await request.post('/auth/login', {
      data: { username: account.username, password: account.password },
    });
    expect(response.status(), 'Test account login').toBe(200);
    await use(request);
  },
});

export { expect };

export async function fillLogin(page: Page, account: Account, password = account.password) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(account.username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

export async function logIn(page: Page, account: Account) {
  await fillLogin(page, account);
  await expect(page.locator('#user-info')).toHaveText(`${account.username} (user)`);
}

export async function customer(session: APIRequestContext, name = 'ZTS Orion'): Promise<number> {
  const response = await session.post('/api/customers', { data: { name } });
  expect(response.status(), 'Seed customer').toBe(200);
  return (await response.json()).id;
}

export async function entry(session: APIRequestContext, data: Entry): Promise<number> {
  const response = await session.post('/api/entries', { data });
  expect(response.status(), 'Seed time entry').toBe(200);
  return (await response.json()).id;
}
