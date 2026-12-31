import { createHash, randomBytes } from 'node:crypto';

/** How long someone stays signed in, in seconds. */
export const sessionLasts = 30 * 24 * 60 * 60;

const hash = (token: string) => createHash('sha256').update(token).digest('hex');

export interface Session {
  userId: string;
  /** Only a new password is allowed. */
  mustChange: boolean;
}

export interface SavedSession extends Session {
  /** Does not say what the browser holds. */
  id: string;
  /** As in `toISOString()`. */
  expires: string;
}

/** Where the product keeps who is signed in. */
export interface SessionPlace {
  add(session: SavedSession): Promise<void>;
  get(id: string): Promise<SavedSession | undefined>;
  delete(id: string): Promise<void>;
  deleteAll(userId: string): Promise<void>;
}

/** Who is signed in, whatever checked the password. */
export class Sessions {
  constructor(private readonly place: SessionPlace) {}

  /** Gives what the browser is to hold. Only its hash is saved. */
  async create(userId: string, mustChange: boolean): Promise<string> {
    const token = randomBytes(32).toString('base64url');
    const expires = new Date(Date.now() + sessionLasts * 1000).toISOString();
    await this.place.add({ id: hash(token), userId, mustChange, expires });
    return token;
  }

  async find(token: string): Promise<Session | undefined> {
    const found = await this.place.get(hash(token));
    if (!found || found.expires <= new Date().toISOString()) return undefined;
    return { userId: found.userId, mustChange: found.mustChange };
  }

  end(token: string): Promise<void> {
    return this.place.delete(hash(token));
  }

  endAll(userId: string): Promise<void> {
    return this.place.deleteAll(userId);
  }
}

/** The token that a browser sent along. */
export function readCookie(header: string | null | undefined, name: string): string {
  const found = (header ?? '').split('; ').find((one) => one.startsWith(`${name}=`));
  return found?.slice(name.length + 1) ?? '';
}

/** Kept from scripts, and never sent along from another website. Without a token, it is removed. */
export const writeCookie = (name: string, token: string, isSecure: boolean) =>
  `${name}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${token ? sessionLasts : 0}` +
  (isSecure ? '; Secure' : '');
