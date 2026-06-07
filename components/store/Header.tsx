"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { useCart } from "@/lib/cart-context";
import type { NavItem } from "@/lib/schema";

export default function Header({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-rose-100 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden -ml-2 p-2 text-ink"
          aria-label="Toggle menu"
        >
          <MenuIcon open={open} />
        </button>

        {/* Logo */}
        <Logo className="md:mr-8" height={56} />

        {/* Desktop nav */}
        <nav className="hidden flex-1 items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-rose-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Cart */}
        <Link
          href="/cart"
          className="relative inline-flex items-center justify-center p-2 text-ink hover:text-rose-700"
          aria-label="Cart"
        >
          <CartIcon />
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[11px] font-semibold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="border-t border-rose-100 bg-cream px-4 py-3 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-rose-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      {open ? (
        <>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="6" y1="18" x2="18" y2="6" />
        </>
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
