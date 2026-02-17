'use client';

import { gql, useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { setSession } from '@/lib/auth';
import { toFriendlyError } from '@/lib/errorMessages';

const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      user {
        id
        email
        role
        country
      }
    }
  }
`;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('captain.marvel@slooze.xyz');
  const [password, setPassword] = useState('Password@123');
  const [login, { loading, error }] = useMutation(LOGIN_MUTATION);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const { data } = await login({ variables: { input: { email, password } } });
    setSession(data.login.accessToken, data.login.user);
    router.push('/dashboard');
  };

  return (
    <section className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      <div className="glass-card p-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-700">Slooze Challenge</p>
        <h1 className="mb-3 text-3xl font-bold">Role-based food ordering with country restriction</h1>
        <p className="text-sm text-slate-600">Use seeded credentials to test all role permissions. Admin can checkout, cancel, and manage payment methods.</p>
      </div>

      <form className="glass-card p-7" onSubmit={onSubmit}>
        <h2 className="mb-5 text-2xl font-semibold">Login</h2>
        <div className="space-y-3">
          <input className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none ring-0 focus:border-amber-400" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none ring-0 focus:border-amber-400" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          {error ? <p className="text-sm text-rose-600">{toFriendlyError(error)}</p> : null}
          <button disabled={loading} className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50">{loading ? 'Signing in...' : 'Sign in'}</button>
        </div>
      </form>
    </section>
  );
}
