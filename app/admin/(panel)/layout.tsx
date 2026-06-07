import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/app/admin/actions";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen bg-blush md:flex">
      {/* Sidebar */}
      <aside className="border-b border-rose-100 bg-cream md:fixed md:inset-y-0 md:w-64 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col p-5">
          <Link href="/admin" className="px-2 text-xl font-semibold text-ink">
            Rang Ravish
            <span className="block font-script text-base text-rose-600">
              admin
            </span>
          </Link>

          <div className="mt-6 flex-1">
            <AdminNav />
          </div>

          <div className="mt-6 border-t border-rose-100 pt-4">
            <Link
              href="/"
              target="_blank"
              className="block rounded-xl px-3 py-2 text-sm text-ink-soft hover:bg-rose-50"
            >
              ↗ View store
            </Link>
            <p className="mt-3 px-3 text-xs text-ink-soft">
              Signed in as
              <br />
              <span className="font-medium text-ink">{session.email}</span>
            </p>
            <form action={logoutAction} className="mt-2">
              <button
                type="submit"
                className="w-full rounded-xl px-3 py-2 text-left text-sm text-rose-700 hover:bg-rose-50"
              >
                ⎋ Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 md:ml-64">
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
