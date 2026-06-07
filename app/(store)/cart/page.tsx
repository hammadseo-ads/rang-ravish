"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart, itemKey } from "@/lib/cart-context";
import { formatPKR } from "@/lib/format";

export default function CartPage() {
  const { items, subtotal, setQty, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <span className="text-5xl">🛍️</span>
        <h1 className="mt-4 text-3xl font-semibold text-ink">
          Your cart is empty
        </h1>
        <p className="mt-2 text-ink-soft">
          Add a little handmade blossom to brighten your day.
        </p>
        <Link
          href="/collections"
          className="mt-8 inline-block rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-ink">Your cart</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* Items */}
        <ul className="lg:col-span-2 divide-y divide-rose-100">
          {items.map((item) => {
            const key = itemKey(item);
            return (
              <li key={key} className="flex gap-4 py-5">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-rose-50">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl">
                      🌸
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-medium text-ink hover:text-rose-700"
                    >
                      {item.title}
                    </Link>
                    <span className="font-semibold text-ink">
                      {formatPKR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                  {item.variant && (
                    <p className="mt-0.5 text-sm text-ink-soft">{item.variant}</p>
                  )}
                  <p className="text-sm text-ink-soft">
                    {formatPKR(item.unitPrice)} each
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full border border-rose-200">
                      <button
                        onClick={() => setQty(key, item.quantity - 1)}
                        className="px-3 py-1.5 text-ink-soft hover:text-rose-700"
                        aria-label="Decrease"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => setQty(key, item.quantity + 1)}
                        className="px-3 py-1.5 text-ink-soft hover:text-rose-700"
                        aria-label="Increase"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => remove(key)}
                      className="text-sm text-ink-soft underline-offset-2 hover:text-rose-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-rose-100 bg-blush p-6">
          <h2 className="text-lg font-semibold text-ink">Order summary</h2>
          <div className="mt-4 flex justify-between text-sm">
            <span className="text-ink-soft">Subtotal</span>
            <span className="font-medium text-ink">{formatPKR(subtotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-ink-soft">Shipping</span>
            <span className="text-ink-soft">Calculated at checkout</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-rose-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-rose-700"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/collections"
            className="mt-3 block text-center text-sm text-ink-soft hover:text-rose-700"
          >
            Continue shopping
          </Link>
          <p className="mt-4 text-center text-xs text-rose-700">
            💵 Cash on Delivery available
          </p>
        </div>
      </div>
    </div>
  );
}
