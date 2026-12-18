import { customer, expect, fillLogin, logIn, test } from '../fixtures/session';

test('AUTH-01 signs in and identifies the account', async ({ page, account }) => {
  await logIn(page, account);
  await expect(page.getByRole('button', { name: 'Tracker', exact: true })).toBeVisible();
  await expect(page.locator('#login-screen')).toBeHidden();
});

test('AUTH-02 rejects a wrong password', async ({ page, account }) => {
  await fillLogin(page, account, 'intentionally-wrong');
  await expect(page.locator('#login-error')).toHaveText('Invalid credentials');
  await expect(page.locator('#app')).toBeHidden();
});

test('AUTH-03 remains signed out after reload', async ({ page, account }) => {
  await logIn(page, account);
  await page.getByRole('button', { name: 'Logout', exact: true }).click();
  await expect(page.locator('#login-screen')).toBeVisible();
  await page.reload();
  await expect(page.locator('#login-screen')).toBeVisible();
  await expect(page.locator('#app')).toBeHidden();
});

test('AUTH-04 shows regular account options without the Users tab', async ({ page, account }) => {
  await logIn(page, account);
  await expect(page.getByRole('button', { name: 'Account', exact: true })).toBeVisible();
  await expect(page.locator('#tab-users')).toBeHidden();
});

test('TMR-01 requires a customer before starting', async ({ page, account }) => {
  await logIn(page, account);
  const warning = page.waitForEvent('dialog');
  const start = page.locator('#btn-start').click();
  const dialog = await warning;
  const message = dialog.message();
  await dialog.accept();
  await start;
  expect(message).toBe('Please select a customer');
  await expect(page.locator('#timer-display')).toHaveText('00:00:00');
  await expect(page.locator('#btn-pause')).toBeHidden();
});

test('TMR-02 excludes paused time and saves one entry', async ({ page, account, session }) => {
  const id = await customer(session);
  await page.clock.install({ time: new Date('2026-03-10T09:00:00+01:00') });
  await page.clock.pauseAt(new Date('2026-03-10T09:01:00+01:00'));
  await logIn(page, account);
  await page.locator('#track-customer').selectOption(String(id));
  await page.locator('#track-desc').fill('Paused work');
  await page.locator('#btn-start').click();
  await page.clock.runFor(60_000);
  await page.locator('#btn-pause').click();
  await page.clock.runFor(120_000);
  await expect(page.locator('#timer-display')).toHaveText('00:01:00');
  await page.locator('#btn-resume').click();
  await page.clock.runFor(60_000);
  await page.locator('#btn-stop').click();
  await expect(page.locator('#save-total-info')).toHaveText('2 min');
  await page.locator('#save-modal').getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  const rows = page.locator('#entries-body tr');
  await expect(rows).toHaveCount(1);
  await expect(rows.first().getByRole('cell', { name: '2', exact: true })).toBeVisible();
  await expect(rows.first()).toContainText('Paused work');
});

test('TMR-03 restores a paused timer after reload and can discard it', async ({ page, account, session }) => {
  const id = await customer(session);
  await page.clock.install({ time: new Date('2026-03-10T09:00:00+01:00') });
  await page.clock.pauseAt(new Date('2026-03-10T09:01:00+01:00'));
  await logIn(page, account);
  await page.locator('#track-customer').selectOption(String(id));
  await page.locator('#track-desc').fill('Reload checkpoint');
  await page.locator('#btn-start').click();
  await page.clock.runFor(60_000);
  await page.locator('#btn-pause').click();
  await page.reload();
  await expect(page.locator('#btn-resume')).toBeVisible();
  await expect(page.locator('#timer-display')).toHaveText('00:01:00');
  await expect(page.locator('#track-desc')).toHaveValue('Reload checkpoint');
  await page.locator('#btn-stop').click();
  await page.getByRole('button', { name: 'Discard', exact: true }).click();
  await expect(page.locator('#timer-display')).toHaveText('00:00:00');
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  const response = await session.get('/api/entries');
  expect(await response.json()).toEqual([]);
});
