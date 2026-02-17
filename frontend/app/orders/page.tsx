'use client';

import { gql, useMutation, useQuery } from '@apollo/client';
import AuthGuard from '@/components/AuthGuard';
import { getUser } from '@/lib/auth';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import { toFriendlyError } from '@/lib/errorMessages';

const MY_ORDERS_QUERY = gql`
  query MyOrders {
    myOrders {
      id
      country
      status
      totalAmount
      createdAt
      items {
        id
        menuItemId
        menuItemName
        quantity
      }
    }
  }
`;

const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
    }
  }
`;

const CHECKOUT_ORDER = gql`
  mutation CheckoutOrder($orderId: String!) {
    checkoutOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

const CANCEL_ORDER = gql`
  mutation CancelOrder($orderId: String!) {
    cancelOrder(orderId: $orderId) {
      id
      status
    }
  }
`;

const statusBadgeClass: Record<string, string> = {
  CREATED: 'badge badge-warn',
  PAID: 'badge badge-brand',
  CANCELLED: 'badge badge-danger'
};

export default function OrdersPage() {
  const user = getUser();
  const canManageOrders = user?.role === 'ADMIN' || user?.role === 'MANAGER';
  const { items, clear, decrementItem, removeItem, addItem } = useCartStore();
  const [createError, setCreateError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const { data, loading, error, refetch } = useQuery(MY_ORDERS_QUERY);
  const [createOrder, { loading: creating }] = useMutation(CREATE_ORDER);
  const [checkoutOrder] = useMutation(CHECKOUT_ORDER);
  const [cancelOrder] = useMutation(CANCEL_ORDER);

  const handleCreateOrder = async () => {
    if (!items.length) return;
    setCreateError(null);
    setActionError(null);

    const normalizedItems = items
      .map((item: any) => ({
        menuItemId: typeof item.menuItemId === 'string' ? item.menuItemId : item.id,
        quantity: item.quantity
      }))
      .filter((item) => typeof item.menuItemId === 'string' && item.menuItemId.length > 0 && item.quantity > 0);

    if (normalizedItems.length === 0) {
      setCreateError('Cart contains invalid items. Please re-add menu items from Restaurants.');
      return;
    }

    try {
      await createOrder({
        variables: {
          input: {
            items: normalizedItems
          }
        }
      });

      clear();
      await refetch();
    } catch (error) {
      setActionError(toFriendlyError(error));
    }
  };

  return (
    <AuthGuard>
      <section className="mb-4 grid gap-4 md:grid-cols-3">
        <div className="glass-card p-5 md:col-span-2">
          <h1 className="mb-1 text-3xl font-bold">Orders</h1>
          <p className="text-sm text-slate-600">Create from cart, then checkout/cancel based on role.</p>
        </div>

        <div className="glass-card p-5">
          <p className="text-sm text-slate-600">Cart items</p>
          <p className="mb-3 text-3xl font-bold">{items.length}</p>
          <div className="mb-3 space-y-2">
            {items.map((item) => (
              <div key={item.menuItemId} className="flex items-center justify-between rounded-lg border border-amber-100 bg-white px-2 py-1 text-xs">
                <span>{item.name} x {item.quantity}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => decrementItem(item.menuItemId)} className="rounded border border-amber-200 px-2">-</button>
                  <button onClick={() => addItem({ menuItemId: item.menuItemId, name: item.name, price: item.price })} className="rounded border border-amber-200 px-2">+</button>
                  <button onClick={() => removeItem(item.menuItemId)} className="rounded border border-rose-200 px-2 text-rose-700">x</button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCreateOrder}
              disabled={creating || items.length === 0}
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 font-semibold text-white disabled:opacity-50"
            >
              {creating ? 'Creating...' : 'Create Order'}
            </button>
            <button
              onClick={() => {
                clear();
                setCreateError(null);
              }}
              disabled={items.length === 0}
              className="rounded-xl border border-amber-200 px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:opacity-50"
            >
              Clear
            </button>
          </div>
        </div>
      </section>

      {loading ? <p className="text-sm text-slate-600">Loading orders...</p> : null}
      {error ? <p className="text-sm text-rose-600">{toFriendlyError(error)}</p> : null}
      {createError ? <p className="mb-3 text-sm text-rose-600">{createError}</p> : null}
      {actionError ? <p className="mb-3 text-sm text-rose-600">{actionError}</p> : null}

      <div className="space-y-3">
        {data?.myOrders?.map((order: any) => (
          <article key={order.id} className="glass-card p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleString()}</span>
              <span className="badge badge-warn">{order.country}</span>
              <span className={statusBadgeClass[order.status] || 'badge'}>{order.status}</span>
            </div>

            <p className="mb-2 text-sm text-slate-500">Order ID: <span className="font-mono text-xs">{order.id}</span></p>
            <p className="mb-3 text-lg font-semibold">Total: ${order.totalAmount.toFixed(2)}</p>

            <ul className="mb-4 space-y-1 text-sm text-slate-700">
              {order.items.map((item: any) => (
                <li key={item.id} className="rounded-lg border border-amber-100 bg-white px-3 py-2">{item.menuItemName} x {item.quantity}</li>
              ))}
            </ul>

            {canManageOrders && order.status === 'CREATED' ? (
              <div className="flex gap-2">
                <button
                  className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  onClick={async () => {
                    setActionError(null);
                    try {
                      await checkoutOrder({ variables: { orderId: order.id } });
                      await refetch();
                    } catch (error) {
                      setActionError(toFriendlyError(error));
                    }
                  }}
                >
                  Checkout & Pay
                </button>
                <button
                  className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-700"
                  onClick={async () => {
                    setActionError(null);
                    try {
                      await cancelOrder({ variables: { orderId: order.id } });
                      await refetch();
                    } catch (error) {
                      setActionError(toFriendlyError(error));
                    }
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </AuthGuard>
  );
}
