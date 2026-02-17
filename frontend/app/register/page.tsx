'use client';

import { gql, useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { setSession } from '@/lib/auth';
import { toFriendlyError } from '@/lib/errorMessages';

const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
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

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'MEMBER',
    country: 'INDIA'
  });
  const [register, { loading, error }] = useMutation(REGISTER_MUTATION);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const { data } = await register({ variables: { input: form } });
    setSession(data.register.accessToken, data.register.user);
    router.push('/dashboard');
  };

  return (
    <section className="mx-auto max-w-xl glass-card p-7">
      <h1 className="mb-2 text-3xl font-semibold">Create account</h1>
      <p className="mb-6 text-sm text-slate-600">Register a user in either India or America and test role permissions.</p>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none focus:border-amber-400" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} placeholder="Email" />
        <input className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none focus:border-amber-400" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} placeholder="Password" />
        <div className="grid gap-3 sm:grid-cols-2">
          <select className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none focus:border-amber-400" value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}>
            <option value="ADMIN">ADMIN</option>
            <option value="MANAGER">MANAGER</option>
            <option value="MEMBER">MEMBER</option>
          </select>
          <select className="w-full rounded-xl border border-amber-200 bg-white p-3 outline-none focus:border-amber-400" value={form.country} onChange={(e) => setForm((prev) => ({ ...prev, country: e.target.value }))}>
            <option value="INDIA">INDIA</option>
            <option value="AMERICA">AMERICA</option>
          </select>
        </div>
        {error ? <p className="text-sm text-rose-600">{toFriendlyError(error)}</p> : null}
        <button disabled={loading} className="w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">{loading ? 'Creating...' : 'Create account'}</button>
      </form>
    </section>
  );
}
