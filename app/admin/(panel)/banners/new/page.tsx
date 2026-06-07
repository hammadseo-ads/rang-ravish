import Link from "next/link";
import BannerForm from "@/components/admin/BannerForm";
import { saveBanner } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "New banner" };

export default function NewBannerPage() {
  return (
    <div>
      <Link href="/admin/banners" className="text-sm text-rose-700 hover:underline">
        ← Back to banners
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">New banner</h1>
      <div className="mt-6">
        <BannerForm action={saveBanner} />
      </div>
    </div>
  );
}
