import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { banners } from "@/lib/schema";
import BannerForm from "@/components/admin/BannerForm";
import { saveBanner } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit banner" };

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bid = Number.parseInt(id, 10);
  if (Number.isNaN(bid)) notFound();

  const [banner] = await db
    .select()
    .from(banners)
    .where(eq(banners.id, bid))
    .limit(1);
  if (!banner) notFound();

  return (
    <div>
      <Link href="/admin/banners" className="text-sm text-rose-700 hover:underline">
        ← Back to banners
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-ink">Edit banner</h1>
      <div className="mt-6">
        <BannerForm action={saveBanner} banner={banner} />
      </div>
    </div>
  );
}
