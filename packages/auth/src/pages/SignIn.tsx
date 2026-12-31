import { type FormEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { words } from './words.js';

/** What `/api/auth` says. Signing in, signing out and a new password are POSTs under it. */
export interface SignInState {
  signedIn: boolean;
  /** A new password must be chosen before anything else. */
  mustChange: boolean;
  /** What to say above the sign-in form. */
  hint?: string;
}

async function call<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(`/api/auth${path}`, {
    ...(body !== undefined && {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  }).catch(() => {
    throw new Error(words.unreachable);
  });
  const reply = (await response.json().catch(() => ({}))) as T & { message?: string };
  if (!response.ok) throw new Error(reply.message ?? words.failed);
  return reply;
}

/** A form that shows what went wrong, and takes one send at a time. */
export function useSend(work: () => Promise<unknown>) {
  const [problem, setProblem] = useState<string>();
  const [busy, setBusy] = useState(false);
  const send = async (event: FormEvent) => {
    event.preventDefault();
    setProblem(undefined);
    setBusy(true);
    try {
      await work();
    } catch (error) {
      setProblem((error as Error).message);
    }
    setBusy(false);
  };
  return { send, busy, problem };
}

/** A page of its own, before the person is in the product. */
export const WelcomePage = (props: { brand: ReactNode; title: string; children: ReactNode }) => (
  <main className="welcome">
    <p className="brand">{props.brand}</p>
    <h1>{props.title}</h1>
    {props.children}
  </main>
);

const Problem = ({ text }: { text: string | undefined }) =>
  text ? (
    <p className="notice" role="alert">
      {text}
    </p>
  ) : null;

function PasswordField(props: {
  label: string;
  value: string;
  set(value: string): void;
  isNew?: boolean;
  isFirst?: boolean;
}) {
  return (
    <label>
      {props.label}
      <input
        type="password"
        required
        autoFocus={props.isFirst}
        autoComplete={props.isNew ? 'new-password' : 'current-password'}
        value={props.value}
        onChange={(event) => props.set(event.target.value)}
      />
    </label>
  );
}

function SignIn(props: {
  brand: ReactNode;
  hint: string | undefined;
  forgot: string;
  done(): Promise<void>;
}) {
  const [password, setPassword] = useState('');
  const { send, busy, problem } = useSend(async () => {
    await call('/sign-in', { password });
    await props.done();
  });
  return (
    <WelcomePage brand={props.brand} title={words.signIn}>
      {props.hint && <p>{props.hint}</p>}
      <form className="card" onSubmit={(event) => void send(event)}>
        <PasswordField label={words.password} value={password} set={setPassword} isFirst />
        <button type="submit" disabled={busy}>
          {words.signIn}
        </button>
        <Problem text={problem} />
      </form>
      <p className="quiet">{props.forgot}</p>
    </WelcomePage>
  );
}

function NewPassword(props: { brand: ReactNode; done(recoveryCode?: string): Promise<void> }) {
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const { send, busy, problem } = useSend(async () => {
    if (password !== again) throw new Error(words.notTheSame);
    const reply = await call<{ recoveryCode?: string }>('/password', { password });
    await props.done(reply.recoveryCode);
  });
  return (
    <WelcomePage brand={props.brand} title={words.choosePassword}>
      <p>{words.passwordRule}</p>
      <form className="card" onSubmit={(event) => void send(event)}>
        <PasswordField label={words.newPassword} value={password} set={setPassword} isNew isFirst />
        <PasswordField label={words.again} value={again} set={setAgain} isNew />
        <button type="submit" disabled={busy}>
          {words.save}
        </button>
        <Problem text={problem} />
      </form>
    </WelcomePage>
  );
}

export interface SignInGateProps {
  /** The name and logo of the product. */
  brand: ReactNode;
  /** What to do about a forgotten password. */
  forgot: string;
  /** What a recovery code is for, in a product that gives one with the first password. */
  recovery?: string;
  /** The product itself. */
  children: ReactNode;
}

/** Nothing of a product is shown until its owner has signed in with their own password. */
export function SignInGate({ brand, forgot, recovery, children }: SignInGateProps) {
  const [value, setValue] = useState<SignInState>();
  const [problem, setProblem] = useState<string>();
  const asked = useRef(0);
  const shown = useRef(0);
  const reload = useCallback(async () => {
    const turn = ++asked.current;
    try {
      const value = await call<SignInState>('');
      // An answer that took longer than a later one is old news.
      if (turn < shown.current) return;
      shown.current = turn;
      setValue(value);
    } catch (error) {
      setProblem((error as Error).message);
    }
  }, []);
  const [code, setCode] = useState<string>();
  // A reset or another tab can end the session.
  useEffect(() => {
    void reload();
    const timer = setInterval(() => void reload(), 5000);
    return () => clearInterval(timer);
  }, [reload]);

  if (code) {
    return (
      <WelcomePage brand={brand} title={words.recoveryCode}>
        <p>{recovery}</p>
        <p className="code">{code}</p>
        <button type="button" className="primary" onClick={() => setCode(undefined)}>
          {words.codeKept}
        </button>
      </WelcomePage>
    );
  }
  if (!value) return <p className="center">{problem ?? words.loading}</p>;
  if (!value.signedIn) {
    return <SignIn brand={brand} hint={value.hint} forgot={forgot} done={reload} />;
  }
  if (value.mustChange) {
    return (
      <NewPassword
        brand={brand}
        done={async (recoveryCode) => {
          setCode(recoveryCode);
          await reload();
        }}
      />
    );
  }
  return children;
}

/** Signs out, and shows the sign-in page again. */
export const signOut = async () => {
  await call('/sign-out', {});
  location.reload();
};
