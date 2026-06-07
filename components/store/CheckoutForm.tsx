"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPKR } from "@/lib/format";
import { createOrder, type CheckoutState } from "@/app/(store)/checkout/actions";

const initialState: CheckoutState = { ok: false };

export default function CheckoutForm({
  shippingFee,
  freeThreshold,
}: {
  shippingFee: number;
  freeThreshold: number;
}) {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [state, formAction, pending] = useActionState(createOrder, initialState);

  const shipping =
    freeThreshold > 0 && subtotal >= freeThreshold ? 0 : shippingFee;
  const total = subtotal + shipping;

  // On success: clear the cart and go to the confirmation page.
  useEffect(() => {
    if (state.ok && state.orderNumber) {
      clear();
      router.push(`/order/${state.orderNumber}`);
    }
  }, [state, clear, router]);

  if (items.length === 0 && !state.ok) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-semibold text-ink">Your cart is empty</h1>
        <Link
          href="/collections"
          className="mt-6 inline-block rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Browse jewelry
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-10 lg:grid-cols-5">
      {/* Hidden serialized cart */}
      <input
        type="hidden"
        name="items"
        value={JSON.stringify(
          items.map((i) => ({
            productId: i.productId,
            variant: i.variant,
            quantity: i.quantity,
          })),
        )}
      />

      {/* Customer details */}
      <div className="lg:col-span-3">
        <h2 className="text-xl font-semibold text-ink">Delivery details</h2>
        <p className="mt-1 text-sm text-ink-soft">
          We&apos;ll call to confirm before shipping. Payment is Cash on Delivery.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Full name" name="customerName" required />
          <Field label="Phone number" name="phone" type="tel" required placeholder="03xx xxxxxxx" />
          <Field label="Email (optional)" name="email" type="email" className="sm:col-span-2" />
          <Field label="City" name="city" required />
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-ink">
              Complete address
            </label>
            <textarea
              name="address"
              required
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
              placeholder="House #, street, area, landmark…"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-ink">
              Order notes (optional)
            </label>
            <textarea
              name="notes"
              rows={2}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
              placeholder="Any customization request or delivery instruction…"
            />
          </div>
        </div>

        {state.error && (
          <p className="mt-4 rounded-xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
            {state.error}
          </p>
        )}
      </div>

      {/* Summary */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-rose-100 bg-blush p-6">
          <h2 className="text-lg font-semibold text-ink">Your order</h2>

          <ul className="mt-4 space-y-3">
            {items.map((i, idx) => (
              <li key={idx} className="flex justify-between gap-3 text-sm">
                <span className="text-ink-soft">
                  {i.title}
                  {i.variant ? ` — ${i.variant}` : ""}{" "}
                  <span className="text-ink-soft/70">× {i.quantity}</span>
                </span>
                <span className="font-medium text-ink">
                  {formatPKR(i.unitPrice * i.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-rose-100 pt-4 text-sm">
            <Row label="Subtotal" value={formatPKR(subtotal)} />
            <Row
              label="Shipping"
              value={shipping === 0 ? "Free" : formatPKR(shipping)}
            />
            <div className="flex justify-between border-t border-rose-100 pt-3 text-base font-semibold text-ink">
              <span>Total (COD)</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="mt-6 w-full rounded-full bg-rose-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/20 transition-colors hover:bg-rose-700 disabled:opacity-60"
          >
            {pending ? "Placing order…" : "Place order (Cash on Delivery)"}
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">
            💵 No advance payment. Pay cash when your order arrives.
          </p>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-sm font-medium text-ink">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-ink-soft">
      <span>{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
