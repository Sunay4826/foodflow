'use client';

import { gql, useQuery } from '@apollo/client';
import AuthGuard from '@/components/AuthGuard';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import { toFriendlyError } from '@/lib/errorMessages';

const RESTAURANTS_QUERY = gql`
  query Restaurants {
    restaurants {
      id
      name
      country
      menuItems {
        id
        name
        price
      }
    }
  }
`;

export default function RestaurantsPage() {
  const { data, loading, error } = useQuery(RESTAURANTS_QUERY);
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const cartItems = useCartStore((state) => state.items);
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onAdd = (item: { id: string; name: string; price: number }) => {
    addItem({ menuItemId: item.id, name: item.name, price: item.price });
    setAddedMap((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [item.id]: false }));
    }, 800);
  };

  return (
    <AuthGuard>
      <section className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Restaurants</h1>
          <p className="text-sm text-slate-600">Curated menu by your assigned country</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge badge-brand">{data?.restaurants?.length ?? 0} places</span>
          <span className="badge badge-warn">{totalItems} in cart</span>
        </div>
      </section>

      {loading ? <p className="text-sm text-slate-600">Loading restaurants...</p> : null}
      {error ? <p className="text-sm text-rose-600">{toFriendlyError(error)}</p> : null}

      <section className="mb-5 glass-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-600">Live cart preview</p>
          <p className="text-sm font-semibold">Total: ${totalPrice.toFixed(2)}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {cartItems.length === 0 ? <p className="text-sm text-slate-500">Cart is empty</p> : null}
          {cartItems.map((item) => (
            <div key={item.menuItemId} className="flex items-center gap-1 rounded-full border border-amber-200 bg-white px-2 py-1 text-xs font-medium">
              <span className="px-1">{item.name} x {item.quantity}</span>
              <button
                onClick={() => decrementItem(item.menuItemId)}
                className="rounded-full border border-amber-200 px-2 py-0.5 text-[11px] hover:bg-amber-50"
                title="Decrease quantity"
              >
                -
              </button>
              <button
                onClick={() => addItem({ menuItemId: item.menuItemId, name: item.name, price: item.price })}
                className="rounded-full border border-amber-200 px-2 py-0.5 text-[11px] hover:bg-amber-50"
                title="Increase quantity"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.menuItemId)}
                className="rounded-full border border-rose-200 px-2 py-0.5 text-[11px] text-rose-700 hover:bg-rose-50"
                title="Remove item"
              >
                x
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {data?.restaurants?.map((restaurant: any) => (
          <article key={restaurant.id} className="glass-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">{restaurant.name}</h2>
              <span className="badge badge-warn">{restaurant.country}</span>
            </div>

            <div className="space-y-2">
              {restaurant.menuItems.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl border border-amber-100 bg-white p-3 text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-slate-500">${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => onAdd({ id: item.id, name: item.name, price: item.price })}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                  >
                    {addedMap[item.id] ? 'Added' : 'Add to cart'}
                  </button>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </AuthGuard>
  );
}
