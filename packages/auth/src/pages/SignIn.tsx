import { type FormEvent, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { words } from './words.js';

/** What `/api/auth` says. Signing in, signing out and a new password are POSTs under it. */
export interface SignInState {
  signedIn: boolean;
  /** A new password must be chosen before anything else. */
  mustChange: boolean;
  /** What to say above the sign-in form. */
  hint?: string;
  /** Said only to someone who is signed in: the password is the one that everyone knows. */
  isStandard?: boolean;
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
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { send, busy, problem } = useSend(async () => {
    await call('/sign-in', { username, password });
    await props.done();
  });
  return (
    <WelcomePage brand={props.brand} title={words.signIn}>
      {props.hint && <p>{props.hint}</p>}
      <form className="card" onSubmit={(event) => void send(event)}>
        <label>
          {words.username}
          <input
            required
            autoFocus
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
        <PasswordField label={words.password} value={password} set={setPassword} />
        <button type="submit" disabled={busy}>
          {words.signIn}
        </button>
        <Problem text={problem} />
      </form>
      <p className="quiet">{props.forgot}</p>
    </WelcomePage>
  );
}

/** Asks for a new password, twice, and for the one now unless the person has just typed it. */
function useNewPassword(needsCurrent: boolean, done: (recoveryCode?: string) => Promise<void>) {
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const sending = useSend(async () => {
    if (password !== again) throw new Error(words.notTheSame);
    const reply = await call<{ recoveryCode?: string }>('/password', {
      password,
      ...(needsCurrent && { current }),
    });
    setCurrent('');
    setPassword('');
    setAgain('');
    await done(reply.recoveryCode);
  });
  const fields = (
    <>
      {needsCurrent && (
        <PasswordField label={words.currentPassword} value={current} set={setCurrent} />
      )}
      <PasswordField
        label={words.newPassword}
        value={password}
        set={setPassword}
        isNew
        isFirst={!needsCurrent}
      />
      <PasswordField label={words.again} value={again} set={setAgain} isNew />
      <button type="submit" disabled={sending.busy}>
        {words.save}
      </button>
      <Problem text={sending.problem} />
    </>
  );
  return { fields, send: sending.send };
}

function NewPassword(props: { brand: ReactNode; done(recoveryCode?: string): Promise<void> }) {
  const { fields, send } = useNewPassword(false, props.done);
  return (
    <WelcomePage brand={props.brand} title={words.choosePassword}>
      <p>{words.passwordRule}</p>
      <form className="card" onSubmit={(event) => void send(event)}>
        {fields}
      </form>
    </WelcomePage>
  );
}

/** For whoever is signed in and wants another password. */
export function ChangePassword({ recovery }: { recovery?: string }) {
  const [isStandard, setIsStandard] = useState(false);
  const [done, setDone] = useState<{ code: string | undefined }>();
  const { fields, send } = useNewPassword(true, async (code) => {
    setIsStandard(false);
    setDone({ code });
  });
  useEffect(() => {
    call<SignInState>('').then(
      (state) => setIsStandard(state.isStandard === true),
      () => {},
    );
  }, []);
  return (
    <form className="card" onSubmit={(event) => void send(event)}>
      <h2>{words.changePassword}</h2>
      {isStandard && <p>{words.isStandard}</p>}
      <p className="quiet">{words.passwordRule}</p>
      {fields}
      {done && <p role="status">{words.changed}</p>}
      {done?.code && (
        <>
          <h3>{words.recoveryCode}</h3>
          <p>{recovery}</p>
          <p className="code">{done.code}</p>
        </>
      )}
    </form>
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
