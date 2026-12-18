import { customer, entry, expect, logIn, test } from '../fixtures/session';

test('CUS-01 creates and renames a customer in both screens', async ({ page, account }) => {
  await logIn(page, account);
  await page.getByRole('button', { name: 'Customers', exact: true }).click();
  await page.locator('button[data-i18n="addCustomer"]').click();
  const modal = page.locator('#customer-modal');
  await modal.locator('#cust-name').fill('ZTS Atlas');
  await modal.getByRole('button', { name: 'Save', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'ZTS Atlas' });
  await row.getByRole('button', { name: 'Edit', exact: true }).click();
  await modal.locator('#cust-name').fill('ZTS Atlas North');
  await modal.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByRole('cell', { name: 'ZTS Atlas North', exact: true })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'ZTS Atlas', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Tracker', exact: true }).click();
  await expect(page.locator('#track-customer option').filter({ hasText: 'ZTS Atlas North' })).toHaveCount(1);
});

test('CUS-02 keeps a customer with a linked entry', async ({ page, account, session }) => {
  const id = await customer(session);
  await entry(session, {
    customer_id: id, date: '2026-03-10', time_from: '09:00', time_to: '09:30', minutes: 30,
    description: 'Linked appointment',
  });
  await logIn(page, account);
  await page.getByRole('button', { name: 'Customers', exact: true }).click();
  const row = page.getByRole('row').filter({ hasText: 'ZTS Orion' });
  const messages: string[] = [];
  const onDialog = async (dialog: import('playwright').Dialog) => {
    messages.push(dialog.message());
    await dialog.accept();
  };
  page.on('dialog', onDialog);
  await row.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect.poll(() => messages).toContain('Cannot delete customer: there are entries referencing it');
  page.off('dialog', onDialog);
  await expect(row).toBeVisible();
  expect(await (await session.get('/api/entries')).json()).toMatchObject([{ customer_id: id, minutes: 30 }]);
});
