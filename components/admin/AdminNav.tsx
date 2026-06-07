"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: "📊", exact: true },
  { href: "/admin/orders", label: "Orders", icon: "🧾" },
  { href: "/admin/products", label: "Products", icon: "💍" },
  { href: "/admin/collections", label: "Collections", icon: "🗂️" },
  { href: "/admin/banners", label: "Banners", icon: "🖼️" },
  { href: "/admin/navigation", label: "Navigation", icon: "🧭" },
  { href: "/admin/footer", label: "Footer", icon: "📎" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {LINKS.map((l) => {
        const active = l.exact
          ? pathname === l.href
          : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-rose-100 text-rose-800"
                : "text-ink-soft hover:bg-rose-50 hover:text-ink"
            }`}
          >
            <span>{l.icon}</span>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
