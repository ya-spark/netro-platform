import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const hash = promisify(scrypt) as (password: string, salt: Buffer, size: number) => Promise<Buffer>;

const shortest = 8;
/** Wrong passwords before each further one has to wait. */
const free = 5;

/** What is saved of a password. The password cannot be read from it. */
export interface SavedPassword {
  salt: string;
  hash: string;
}

/** Where the product keeps the password of one user. */
export interface PasswordPlace {
  /** Asked each time, because another program can change it meanwhile. */
  get(): Promise<SavedPassword | undefined>;
  set(value: SavedPassword): Promise<void>;
}

/** The person has to choose another password. The message says why. */
export class PasswordRefused extends Error {
  override readonly name = 'PasswordRefused';
}

export type PasswordCheck =
  /** With `mustChange`, it was the first password, which is only good for choosing another. */
  { ok: true; mustChange: boolean } | { ok: false; refused: string; retryAfter?: number };

export interface PasswordsOptions {
  /** Opens nothing until it has been changed, and nothing after that. */
  first: string;
  now?: () => number;
}

/** Checks the password of one user, and slows down whoever is guessing. */
export class Passwords {
  private wrong = 0;
  private waitUntil = 0;
  private readonly now: () => number;

  constructor(private readonly options: PasswordsOptions) {
    this.now = options.now ?? Date.now;
  }

  async check(place: PasswordPlace, given: unknown): Promise<PasswordCheck> {
    const left = Math.ceil((this.waitUntil - this.now()) / 1000);
    if (left > 0) {
      const refused = `Too many wrong passwords. Wait ${left} seconds.`;
      return { ok: false, refused, retryAfter: left };
    }
    // Counted before the password is checked, so that many at once cannot slip through.
    this.wrong++;
    const wait = this.wrong > free ? Math.min(2 ** (this.wrong - free - 1), 300) : 0;
    this.waitUntil = this.now() + wait * 1000;
    const saved = await place.get();
    if (typeof given === 'string' && (await this.matches(saved, given))) {
      this.startOver();
      return { ok: true, mustChange: saved === undefined };
    }
    const refused = 'That password is not right.';
    return { ok: false, refused, ...(wait > 0 && { retryAfter: wait }) };
  }

  async set(place: PasswordPlace, password: string): Promise<void> {
    const { first } = this.options;
    if (password.length < shortest || password.toLowerCase() === first.toLowerCase()) {
      throw new PasswordRefused(
        `Choose a password of at least ${shortest} characters that is not the first one.`,
      );
    }
    const salt = randomBytes(16);
    const secret = await hash(password, salt, 32);
    await place.set({ salt: salt.toString('hex'), hash: secret.toString('hex') });
    this.startOver();
  }

  private startOver() {
    this.wrong = 0;
    this.waitUntil = 0;
  }

  private async matches(saved: SavedPassword | undefined, given: string): Promise<boolean> {
    const salt = saved ? Buffer.from(saved.salt, 'hex') : Buffer.alloc(16);
    const [tried, right] = await Promise.all([
      hash(given, salt, 32),
      saved ? Buffer.from(saved.hash, 'hex') : hash(this.options.first, salt, 32),
    ]);
    return timingSafeEqual(tried, right);
  }
}
