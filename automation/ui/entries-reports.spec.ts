import { readFile } from 'node:fs/promises';
import { customer, entry, expect, logIn, test } from '../fixtures/session';
import type { Page } from 'playwright/test';

const sample = { date: '2026-03-10', time_from: '09:00', time_to: '09:30', minutes: 30, description: 'Design review' };

async function openEntry(page: Page, customerId: number) {
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  await page.locator('button[data-i18n="addEntry"]').click();
  await page.locator('#add-entry-customer').selectOption(String(customerId));
  await page.locator('#add-entry-date').fill(sample.date);
}

async function downloadCsv(page: Page) {
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Export CSV', exact: true }).click(),
  ]);
  return (await readFile(await file.path(), 'utf8')).replace(/^\uFEFF/, '');
}

test('ENT-01 saves a one-minute manual entry', async ({ page, account, session }) => {
  const id = await customer(session);
  await logIn(page, account);
  await openEntry(page, id);
  await page.locator('#add-entry-from').fill('09:00');
  await page.locator('#add-entry-to').fill('09:01');
  await page.locator('#add-entry-desc').fill('One-minute handover');
  await expect(page.locator('#add-entry-duration')).toHaveText('1 min');
  await page.locator('#add-entry-modal').getByRole('button', { name: 'Save', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'One-minute handover' });
  await expect(row.getByRole('cell', { name: '1', exact: true })).toBeVisible();
  await expect(row).toContainText('09:01');
});

test('ENT-02 calculates a midnight crossing', async ({ page, account, session }) => {
  const id = await customer(session);
  await logIn(page, account);
  await openEntry(page, id);
  await page.locator('#add-entry-from').fill('23:55');
  await page.locator('#add-entry-to').fill('00:05');
  await page.locator('#add-entry-desc').fill('Midnight handover');
  await expect(page.locator('#add-entry-duration')).toHaveText('10 min');
  await page.locator('#add-entry-modal').getByRole('button', { name: 'Save', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'Midnight handover' });
  await expect(row.getByRole('cell', { name: '10', exact: true })).toBeVisible();
  await expect(row).toContainText('2026-03-10');
});

test('ENT-03 leaves an incomplete entry unsaved', async ({ page, account, session }) => {
  const id = await customer(session);
  await logIn(page, account);
  await openEntry(page, id);
  await page.locator('#add-entry-from').fill('09:00');
  await page.locator('#add-entry-to').fill('');
  await page.locator('#add-entry-modal').getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.locator('#add-entry-modal')).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  expect(await (await session.get('/api/entries')).json()).toEqual([]);
});

test('ENT-04 recalculates the duration and persists an edit after reload', async ({ page, account, session }) => {
  const id = await customer(session);
  await entry(session, { ...sample, customer_id: id });
  await logIn(page, account);
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: sample.description });
  await row.getByRole('button', { name: 'Edit', exact: true }).click();
  await page.locator('#add-entry-to').fill('09:45');
  await expect(page.locator('#add-entry-duration')).toHaveText('45 min');
  await page.locator('#add-entry-modal').getByRole('button', { name: 'Save', exact: true }).click();
  await expect(row.getByRole('cell', { name: '45', exact: true })).toBeVisible();
  await page.reload();
  await expect(row.getByRole('cell', { name: '45', exact: true })).toBeVisible();
  await expect(row).toContainText('09:45');
});

test('ENT-05 leaves an entry when deletion is cancelled', async ({ page, account, session }) => {
  const id = await customer(session);
  await entry(session, { ...sample, customer_id: id });
  await logIn(page, account);
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: sample.description });
  page.once('dialog', dialog => dialog.dismiss());
  await row.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(row).toBeVisible();
  const stored = await session.get('/api/entries');
  expect(await stored.json()).toMatchObject([{ description: sample.description, minutes: 30 }]);
});

test('RPT-01 agrees with the entries and recalculates for one customer', async ({ page, account, session }) => {
  const orion = await customer(session);
  const vega = await customer(session, 'ZTS Vega');
  await entry(session, { ...sample, customer_id: orion });
  await entry(session, { ...sample, customer_id: vega, time_to: '10:15', minutes: 75, description: 'Planning' });
  await logIn(page, account);
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  await expect(page.locator('#entries-body tr')).toHaveCount(2);
  await expect(page.getByRole('cell', { name: '30', exact: true })).toBeVisible();
  await expect(page.getByRole('cell', { name: '75', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Reports', exact: true }).click();
  await expect(page.locator('#rpt-total')).toHaveText('2');
  await expect(page.locator('#rpt-minutes')).toHaveText('105');
  await expect(page.locator('#rpt-hours-fmt')).toHaveText('1h 45min');
  await page.locator('#report-customer').selectOption(String(vega));
  await expect(page.locator('#rpt-total')).toHaveText('1');
  await expect(page.locator('#rpt-minutes')).toHaveText('75');
  await expect(page.locator('#report-blocks')).not.toContainText('ZTS Orion');
});

test('RPT-02 exports decimal minutes and escapes commas and quotes', async ({ page, account, session }) => {
  const id = await customer(session);
  const description = 'Review, "handover"';
  await entry(session, { ...sample, customer_id: id, description });
  await logIn(page, account);
  await page.getByRole('button', { name: 'Entries', exact: true }).click();
  await expect(page.getByRole('cell', { name: description })).toBeVisible();
  const csv = await downloadCsv(page);
  expect(csv.trimEnd().split('\n')).toEqual([
    'Customer,Date,From,To,Minutes,Description',
    '"ZTS Orion","2026-03-10","09:00","09:30","30","Review, ""handover"""',
  ]);
});

test('RPT-03 preserves a valid zero-minute entry in CSV', async ({ page, account, session }, testInfo) => {
  const id = await customer(session);
  await logIn(page, account);
  await openEntry(page, id);
  await page.locator('#add-entry-from').fill('09:00');
  await page.locator('#add-entry-to').fill('09:00');
  await page.locator('#add-entry-desc').fill('Zero-minute checkpoint');
  await expect(page.locator('#add-entry-duration')).toHaveText('0 min');
  await page.locator('#add-entry-modal').getByRole('button', { name: 'Save', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'Zero-minute checkpoint' });
  const minutes = row.getByRole('cell', { name: '0', exact: true });
  await expect(minutes).toBeVisible();
  const csv = await downloadCsv(page);
  await testInfo.attach('zero-minute-export', { body: csv, contentType: 'text/csv' });
  await testInfo.attach('zero-minute-ui', { body: await row.screenshot(), contentType: 'image/png' });
  expect(csv.trimEnd().split('\n')[1]).toBe(
    '"ZTS Orion","2026-03-10","09:00","09:00","0","Zero-minute checkpoint"',
  );
});
