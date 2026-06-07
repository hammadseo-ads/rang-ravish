import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { navItems, footerLinks } from "@/lib/schema";
import { getSettings } from "@/lib/settings";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/store/Header";
import Footer from "@/components/store/Footer";
import WhatsAppButton from "@/components/store/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [nav, footer, settings] = await Promise.all([
    db
      .select()
      .from(navItems)
      .where(eq(navItems.isActive, true))
      .orderBy(asc(navItems.sortOrder)),
    db.select().from(footerLinks).orderBy(asc(footerLinks.sortOrder)),
    getSettings(),
  ]);

  return (
    <CartProvider>
      {settings.announcement_bar && (
        <div className="bg-rose-600 px-3 py-2 text-center text-[11px] font-medium leading-tight tracking-wide text-white sm:text-xs">
          {settings.announcement_bar}
        </div>
      )}
      <Header navItems={nav} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer links={footer} settings={settings} />
      <WhatsAppButton number={settings.whatsapp_number} />
    </CartProvider>
  );
}
