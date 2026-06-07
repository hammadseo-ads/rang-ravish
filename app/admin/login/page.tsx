import Logo from "@/components/store/Logo";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Admin Login" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-blush px-4">
      <div className="w-full max-w-sm rounded-2xl border border-rose-100 bg-cream p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo height={60} />
          <h1 className="mt-4 text-2xl font-semibold text-ink">Admin Panel</h1>
          <p className="text-sm text-ink-soft">Sign in to manage your store</p>
        </div>
        <LoginForm from={from ?? "/admin"} />
      </div>
    </div>
  );
}
