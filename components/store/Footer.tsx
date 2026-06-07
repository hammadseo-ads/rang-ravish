import Link from "next/link";
import Logo from "./Logo";
import type { FooterLink } from "@/lib/schema";
import type { SiteSettings } from "@/lib/settings";

export default function Footer({
  links,
  settings,
}: {
  links: FooterLink[];
  settings: SiteSettings;
}) {
  // Group footer links by groupLabel, preserving order.
  const groups: { label: string; links: FooterLink[] }[] = [];
  for (const l of links) {
    let g = groups.find((x) => x.label === l.groupLabel);
    if (!g) {
      g = { label: l.groupLabel, links: [] };
      groups.push(g);
    }
    g.links.push(l);
  }

  return (
    <footer className="mt-20 border-t border-rose-100 bg-blush">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-6">
            <Logo height={52} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {settings.footer_about}
            </p>
            <div className="mt-5 flex gap-3">
              {settings.instagram_url && (
                <SocialLink href={settings.instagram_url} label="Instagram" />
              )}
              {settings.facebook_url && (
                <SocialLink href={settings.facebook_url} label="Facebook" />
              )}
              {settings.tiktok_url && (
                <SocialLink href={settings.tiktok_url} label="TikTok" />
              )}
            </div>
          </div>

          {/* Dynamic link groups */}
          {groups.map((g) => (
            <div key={g.label}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink">
                {g.label}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.id}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink-soft transition-colors hover:text-rose-700"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {settings.contact_phone && <li>{settings.contact_phone}</li>}
              {settings.contact_email && (
                <li>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="hover:text-rose-700"
                  >
                    {settings.contact_email}
                  </a>
                </li>
              )}
              <li className="pt-2 text-rose-700">
                Cash on Delivery all over Pakistan
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-rose-100 pt-6 text-xs text-ink-soft sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.brand_name}. All rights
            reserved.
          </p>
          <p className="font-script text-base text-rose-600">
            Handmade with love 🌸
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 text-rose-700 transition-colors hover:bg-rose-100"
    >
      <span className="text-xs font-medium">{label[0]}</span>
    </a>
  );
}
