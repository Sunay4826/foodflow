'use client';

import AuthGuard from '@/components/AuthGuard';
import { clearSession, getUser } from '@/lib/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <AuthGuard>
      <section className="grid gap-5 md:grid-cols-3">
        <div className="glass-card p-6 md:col-span-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">Welcome Back</p>
          <h1 className="mb-5 text-3xl font-bold">Control Center</h1>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-100 p-4">
              <p className="text-xs text-slate-500">Email</p>
              <p className="font-semibold">{user?.email ?? '-'}</p>
            </div>
            <div className="rounded-xl border border-amber-100 p-4">
              <p className="text-xs text-slate-500">Role</p>
              <p className="font-semibold">{user?.role ?? '-'}</p>
            </div>
            <div className="rounded-xl border border-amber-100 p-4 sm:col-span-2">
              <p className="text-xs text-slate-500">Country scope</p>
              <p className="font-semibold">{user?.country ?? '-'}</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="mb-4 text-xl font-semibold">Quick Links</h2>
          <div className="flex flex-col gap-2 text-sm">
            <Link className="rounded-lg border border-amber-100 px-3 py-2 hover:bg-amber-50" href="/restaurants">Browse restaurants</Link>
            <Link className="rounded-lg border border-amber-100 px-3 py-2 hover:bg-amber-50" href="/orders">Manage orders</Link>
            {user?.role === 'ADMIN' ? <Link className="rounded-lg border border-amber-100 px-3 py-2 hover:bg-amber-50" href="/payments">Manage payments</Link> : null}
          </div>
          <button
            className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 font-semibold text-white"
            onClick={() => {
              clearSession();
              router.push('/login');
            }}
          >
            Logout
          </button>
        </div>
      </section>
    </AuthGuard>
  );
}
