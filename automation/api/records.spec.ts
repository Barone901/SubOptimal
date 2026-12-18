import { customer, entry, expect, test } from '../fixtures/session';

const sample = { date: '2026-03-10', time_from: '09:00', time_to: '09:30', minutes: 30, description: 'Design review' };

test('API-01 rejects an entry with no end time', async ({ session }) => {
  const id = await customer(session);
  const { time_to, ...incomplete } = sample;
  const response = await session.post('/api/entries', { data: { ...incomplete, customer_id: id } });
  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({ error: 'Missing required fields' });
  expect(await (await session.get('/api/entries')).json()).toEqual([]);
});

test('API-02 includes both dates of the selected date range', async ({ session }) => {
  const id = await customer(session);
  for (const date of ['2026-03-09', '2026-03-10', '2026-03-11', '2026-03-12']) {
    await entry(session, { ...sample, customer_id: id, date });
  }
  const response = await session.get('/api/entries', {
    params: { dateFrom: '2026-03-10', dateTo: '2026-03-11' },
  });
  expect(response.status()).toBe(200);
  expect((await response.json()).map((row: { date: string }) => row.date)).toEqual(['2026-03-11', '2026-03-10']);
});

test('API-03 shows each account only its own records in the normal list', async ({ session, makeAccount, playwright, baseURL }) => {
  const otherAccount = await makeAccount();
  const other = await playwright.request.newContext({ baseURL });
  try {
    const login = await other.post('/auth/login', {
      data: { username: otherAccount.username, password: otherAccount.password },
    });
    expect(login.status()).toBe(200);
    const first = await customer(session, 'ZTS Orion');
    const second = await customer(other, 'ZTS Vega');
    await entry(session, { ...sample, customer_id: first, description: 'Orion work' });
    await entry(other, { ...sample, customer_id: second, description: 'Vega work' });

    for (const [client, id, description] of [[session, first, 'Orion work'], [other, second, 'Vega work']] as const) {
      const customers = await client.get('/api/customers');
      const entries = await client.get('/api/entries');
      expect(customers.status()).toBe(200);
      expect(entries.status()).toBe(200);
      expect(await customers.json()).toMatchObject([{ id }]);
      expect(await entries.json()).toMatchObject([{ customer_id: id, description }]);
    }
  } finally {
    await other.dispose();
  }
});
