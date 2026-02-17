'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getUser } from '@/lib/auth';
import { useCartStore } from '@/store/cartStore';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/restaurants', label: 'Restaurants' },
  { href: '/orders', label: 'Orders' }
] as const;

export default function NavBar() {
  const [role, setRole] = useState<string | null>(null);
  const [country, setCountry] = useState<string | null>(null);
  const itemCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    const user = getUser();
    setRole(user?.role ?? null);
    setCountry(user?.country ?? null);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-amber-100 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4 sm:px-6">
        <Link href="/dashboard" className="mr-3 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
          FoodFlow
        </Link>

        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-amber-50 hover:text-slate-900">
            {item.label}
          </Link>
        ))}

        <span className="badge badge-brand">Cart {itemCount}</span>

        {role === 'ADMIN' ? (
          <Link href="/payments" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-amber-50 hover:text-slate-900">
            Payments
          </Link>
        ) : null}

        <div className="ml-auto flex items-center gap-2">
          {country ? <span className="badge badge-warn">{country}</span> : null}
          {role ? <span className="badge badge-brand">{role}</span> : null}
          <Link href="/login" className="rounded-full border border-amber-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-amber-50">
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
