import { db } from "./db";
import { settings } from "./schema";
import {
  DEFAULT_SETTINGS,
  type SiteSettings,
} from "./settings-defaults";

// Re-export the pure helpers/types so existing imports of "@/lib/settings" keep working.
export {
  DEFAULT_SETTINGS,
  shippingFeeNumber,
  freeShippingThreshold,
} from "./settings-defaults";
export type { SiteSettings } from "./settings-defaults";

/** Read all settings into a typed object, merged over defaults. */
export async function getSettings(): Promise<SiteSettings> {
  const rows = await db.select().from(settings);
  const map: Record<string, string> = {};
  for (const r of rows) {
    if (r.value !== null) map[r.key] = r.value;
  }
  return { ...DEFAULT_SETTINGS, ...(map as Partial<SiteSettings>) };
}
