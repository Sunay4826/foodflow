'use client';

import { gql, useMutation, useQuery } from '@apollo/client';
import AuthGuard from '@/components/AuthGuard';
import { getUser } from '@/lib/auth';
import { FormEvent, useState } from 'react';
import { toFriendlyError } from '@/lib/errorMessages';

const MY_PAYMENT_METHODS = gql`
  query MyPaymentMethods {
    myPaymentMethods {
      id
      type
      last4
      expiry
    }
  }
`;

const ADD_PAYMENT_METHOD = gql`
  mutation AddPaymentMethod($input: AddPaymentMethodInput!) {
    addPaymentMethod(input: $input) {
      id
    }
  }
`;

const UPDATE_PAYMENT_METHOD = gql`
  mutation UpdatePaymentMethod($input: UpdatePaymentMethodInput!) {
    updatePaymentMethod(input: $input) {
      id
    }
  }
`;

export default function PaymentsPage() {
  const user = getUser();
  const [type, setType] = useState('VISA');
  const [cardNumber, setCardNumber] = useState('4111111111111111');
  const [expiry, setExpiry] = useState('12/28');
  const [formError, setFormError] = useState<string | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editType, setEditType] = useState('');
  const [editExpiry, setEditExpiry] = useState('');
  const [editCardNumber, setEditCardNumber] = useState('');

  const { data, refetch, loading, error } = useQuery(MY_PAYMENT_METHODS, { skip: user?.role !== 'ADMIN' });
  const [addPaymentMethod, { loading: saving }] = useMutation(ADD_PAYMENT_METHOD);
  const [updatePaymentMethod, { loading: updating }] = useMutation(UPDATE_PAYMENT_METHOD);

  if (user?.role !== 'ADMIN') {
    return (
      <AuthGuard>
        <p className="glass-card p-4 text-rose-700">Only ADMIN can manage payment methods.</p>
      </AuthGuard>
    );
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError(null);
    try {
      await addPaymentMethod({ variables: { input: { type, cardNumber, expiry } } });
      setCardNumber('');
      await refetch();
    } catch (error) {
      setFormError(toFriendlyError(error));
    }
  };

  const beginEdit = (method: { id: string; type: string; expiry: string }) => {
    setEditError(null);
    setEditingId(method.id);
    setEditType(method.type);
    setEditExpiry(method.expiry);
    setEditCardNumber('');
  };

  const onUpdate = async (event: FormEvent) => {
    event.preventDefault();
    if (!editingId) return;

    setEditError(null);
    try {
      await updatePaymentMethod({
        variables: {
          input: {
            paymentMethodId: editingId,
            type: editType,
            expiry: editExpiry,
            cardNumber: editCardNumber.trim() ? editCardNumber.trim() : undefined
          }
        }
      });
      setEditingId(null);
      setEditCardNumber('');
      await refetch();
    } catch (error) {
      setEditError(toFriendlyError(error));
    }
  };

  return (
    <AuthGuard>
      <section className="grid gap-4 md:grid-cols-2">
        <form onSubmit={onSubmit} className="glass-card p-6">
          <h1 className="mb-1 text-2xl font-semibold">Payment Methods</h1>
          <p className="mb-4 text-sm text-slate-600">Admin-only billing controls</p>
          <div className="space-y-3">
            <input className="w-full rounded-xl border border-amber-200 bg-white p-3" value={type} onChange={(e) => setType(e.target.value)} placeholder="Type" />
            <input className="w-full rounded-xl border border-amber-200 bg-white p-3" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="Card number" />
            <input className="w-full rounded-xl border border-amber-200 bg-white p-3" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" />
            {formError ? <p className="text-sm text-rose-600">{formError}</p> : null}
            <button className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 font-semibold text-white disabled:opacity-50" disabled={saving}>{saving ? 'Saving...' : 'Save Method'}</button>
          </div>
        </form>

        <div className="glass-card p-6">
          <h2 className="mb-4 text-xl font-semibold">Saved Cards</h2>
          {loading ? <p className="text-sm text-slate-600">Loading...</p> : null}
          {error ? <p className="text-sm text-rose-600">{toFriendlyError(error)}</p> : null}
          {editError ? <p className="mb-3 text-sm text-rose-600">{editError}</p> : null}
          <ul className="space-y-2">
            {data?.myPaymentMethods?.map((method: any) => (
              <li key={method.id} className="rounded-xl border border-amber-100 bg-white p-3 text-sm">
                {editingId === method.id ? (
                  <form className="space-y-2" onSubmit={onUpdate}>
                    <input
                      className="w-full rounded-lg border border-amber-200 bg-white p-2"
                      value={editType}
                      onChange={(e) => setEditType(e.target.value)}
                      placeholder="Card type"
                    />
                    <input
                      className="w-full rounded-lg border border-amber-200 bg-white p-2"
                      value={editExpiry}
                      onChange={(e) => setEditExpiry(e.target.value)}
                      placeholder="MM/YY"
                    />
                    <input
                      className="w-full rounded-lg border border-amber-200 bg-white p-2"
                      value={editCardNumber}
                      onChange={(e) => setEditCardNumber(e.target.value)}
                      placeholder="New card number (optional)"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={updating}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white disabled:opacity-50"
                      >
                        {updating ? 'Updating...' : 'Update'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg border border-amber-200 px-3 py-1.5"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <p className="font-semibold">{method.type}</p>
                    <p>**** **** **** {method.last4}</p>
                    <p className="text-slate-500">Expiry {method.expiry}</p>
                    <button
                      onClick={() => beginEdit(method)}
                      className="mt-2 rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-semibold"
                    >
                      Modify
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </AuthGuard>
  );
}
