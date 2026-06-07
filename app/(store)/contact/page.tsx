import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const s = await getSettings();
  const waLink = `https://wa.me/${s.whatsapp_number.replace(/[^0-9]/g, "")}`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="font-script text-3xl text-rose-600">Say hello</p>
        <h1 className="mt-1 text-4xl font-semibold text-ink">Get in touch</h1>
        <p className="mt-4 text-ink-soft">
          Have a question or a custom request? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-10 space-y-4">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-rose-100 bg-blush p-5 transition-colors hover:bg-rose-50"
        >
          <span className="flex items-center gap-3">
            <span className="text-2xl">💬</span>
            <span>
              <span className="block font-medium text-ink">WhatsApp</span>
              <span className="text-sm text-ink-soft">
                Chat with us for orders & custom pieces
              </span>
            </span>
          </span>
          <span className="text-rose-700">→</span>
        </a>

        {s.contact_phone && (
          <div className="flex items-center gap-3 rounded-2xl border border-rose-100 p-5">
            <span className="text-2xl">📞</span>
            <span>
              <span className="block font-medium text-ink">Phone</span>
              <span className="text-sm text-ink-soft">{s.contact_phone}</span>
            </span>
          </div>
        )}

        {s.contact_email && (
          <a
            href={`mailto:${s.contact_email}`}
            className="flex items-center gap-3 rounded-2xl border border-rose-100 p-5 transition-colors hover:bg-rose-50"
          >
            <span className="text-2xl">✉️</span>
            <span>
              <span className="block font-medium text-ink">Email</span>
              <span className="text-sm text-ink-soft">{s.contact_email}</span>
            </span>
          </a>
        )}

        {s.instagram_url && (
          <a
            href={s.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-rose-100 p-5 transition-colors hover:bg-rose-50"
          >
            <span className="text-2xl">📷</span>
            <span>
              <span className="block font-medium text-ink">Instagram</span>
              <span className="text-sm text-ink-soft">@rangravish</span>
            </span>
          </a>
        )}
      </div>
    </div>
  );
}
