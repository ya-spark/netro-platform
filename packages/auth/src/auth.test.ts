import { expect, test } from 'vitest';
import {
  firstPassword,
  type PasswordPlace,
  Passwords,
  readCookie,
  type SavedPassword,
  type SavedSession,
  Sessions,
  standard,
  writeCookie,
} from './index.js';

function start(first: string = standard.password) {
  let time = 0;
  let saved: SavedPassword | undefined;
  const place: PasswordPlace = {
    get: async () => saved,
    set: async (value) => void (saved = value),
  };
  const passwords = new Passwords({ first, now: () => time });
  return {
    check: (password: unknown, username?: unknown) =>
      passwords.check(place, { password, ...(username !== undefined && { username }) }),
    set: (password: string) => passwords.set(place, password),
    saved: () => saved,
    pass: (seconds: number) => (time += seconds * 1000),
  };
}

test('the standard password works until another is chosen', async () => {
  const { check, set, saved } = start();
  expect(await check('netro', 'netro')).toEqual({ ok: true, isStandard: true });
  expect(await check('netro', ' Netro ')).toMatchObject({ ok: true });
  expect(await check('netro', 'sam')).toMatchObject({ ok: false });
  await expect(set('netro')).rejects.toThrow('at least 8');
  await set('my own password');
  expect(JSON.stringify(saved())).not.toContain('my own');
  expect(await check('netro', 'netro')).toMatchObject({ ok: false });
  expect(await check(undefined)).toMatchObject({ ok: false });
  expect(await check('my own password', 'netro')).toEqual({ ok: true, isStandard: false });
});

test('a server can be set up with a password of its own', async () => {
  expect(firstPassword('')).toBe('netro');
  expect(() => firstPassword('short')).toThrow('NETRO_PASSWORD needs at least 8');
  const { check, set } = start(firstPassword('from the server'));
  expect(await check('netro', 'netro')).toMatchObject({ ok: false });
  expect(await check('from the server', 'netro')).toEqual({ ok: true, isStandard: false });
  await set('my own password');
  expect(await check('from the server', 'netro')).toMatchObject({ ok: false });
});

test('a password that was saved before this package still works', async () => {
  const passwords = new Passwords({ first: 'netro' });
  // Made here by hand, as it has always been saved.
  const { scryptSync } = await import('node:crypto');
  const salt = Buffer.from('00112233445566778899aabbccddeeff', 'hex');
  const saved = {
    salt: salt.toString('hex'),
    hash: scryptSync('netro owner', salt, 32).toString('hex'),
  };
  const place = { get: async () => saved, set: async () => {} };
  expect(await passwords.check(place, { password: 'netro owner' })).toEqual({
    ok: true,
    isStandard: false,
  });
});

test('guessing gets slower, also with many at once', async () => {
  const { check, pass } = start();
  const all = await Promise.all(Array.from({ length: 20 }, () => check('guess')));
  expect(all.filter((one) => 'retryAfter' in one).length).toBeGreaterThanOrEqual(15);
  expect(await check('netro')).toMatchObject({ ok: false, retryAfter: expect.any(Number) });
  pass(300);
  expect(await check('netro')).toMatchObject({ ok: true });
});

test('a session is found by its token until it ends', async () => {
  const kept = new Map<string, SavedSession>();
  const sessions = new Sessions({
    add: async (one) => void kept.set(one.id, one),
    get: async (id) => kept.get(id),
    delete: async (id) => void kept.delete(id),
    deleteAll: async (userId) => {
      for (const [id, one] of kept) if (one.userId === userId) kept.delete(id);
    },
  });
  const [one, two] = [await sessions.create('sam', true), await sessions.create('sam', false)];
  expect(JSON.stringify([...kept])).not.toContain(one);
  expect(await sessions.find(one)).toEqual({ userId: 'sam', mustChange: true });
  await sessions.end(one);
  expect(await sessions.find(one)).toBeUndefined();
  for (const saved of kept.values()) saved.expires = new Date(0).toISOString();
  expect(await sessions.find(two)).toBeUndefined();
  await sessions.endAll('sam');
  expect(kept.size).toBe(0);
});

test('a cookie is kept from scripts and other websites', () => {
  expect(writeCookie('a', 'token', true)).toMatch(/^a=token; .*HttpOnly; SameSite=Strict.*Secure$/);
  expect(writeCookie('a', '', false)).toContain('Max-Age=0');
  expect(readCookie('aa=1; a=2', 'a')).toBe('2');
  expect(readCookie(undefined, 'a')).toBe('');
});
