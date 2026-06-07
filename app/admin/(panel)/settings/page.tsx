import { getSettings } from "@/lib/settings";
import { updateSettings } from "@/app/admin/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Settings" };

export default async function AdminSettingsPage() {
  const s = await getSettings();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-ink">Store settings</h1>
      <p className="mt-1 text-sm text-ink-soft">
        These control your contact details, shipping and the texts shown around
        the store.
      </p>

      <form action={updateSettings} className="mt-6 space-y-6">
        <Section title="Brand & banner">
          <Field label="Brand name" name="brand_name" defaultValue={s.brand_name} />
          <Field
            label="Announcement bar text"
            name="announcement_bar"
            defaultValue={s.announcement_bar}
          />
        </Section>

        <Section title="Contact & social">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="WhatsApp number (with country code, digits only)"
              name="whatsapp_number"
              defaultValue={s.whatsapp_number}
              placeholder="923001234567"
            />
            <Field label="Contact phone" name="contact_phone" defaultValue={s.contact_phone} />
            <Field label="Contact email" name="contact_email" defaultValue={s.contact_email} />
            <Field label="Instagram URL" name="instagram_url" defaultValue={s.instagram_url} />
            <Field label="Facebook URL" name="facebook_url" defaultValue={s.facebook_url} />
            <Field label="TikTok URL" name="tiktok_url" defaultValue={s.tiktok_url} />
          </div>
        </Section>

        <Section title="Shipping (Cash on Delivery)">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Flat shipping fee (Rs.)"
              name="shipping_fee"
              type="number"
              defaultValue={s.shipping_fee}
            />
            <Field
              label="Free shipping over (Rs., 0 to disable)"
              name="free_shipping_threshold"
              type="number"
              defaultValue={s.free_shipping_threshold}
            />
          </div>
        </Section>

        <Section title="Footer">
          <div>
            <label className="text-sm font-medium text-ink">
              Footer “about” text
            </label>
            <textarea
              name="footer_about"
              rows={3}
              defaultValue={s.footer_about}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
            />
          </div>
        </Section>

        <button
          type="submit"
          className="rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-rose-100 bg-cream p-5">
      <h2 className="mb-4 font-semibold text-ink">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
      />
    </div>
  );
}
