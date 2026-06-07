"use client";

import { useActionState } from "react";
import ImageUploader from "./ImageUploader";
import type { ActionState } from "@/app/admin/actions";

type BannerInit = {
  id?: number;
  imageUrl?: string | null;
  title?: string | null;
  subtitle?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  align?: string;
  sortOrder?: number;
  isActive?: boolean;
};

export default function BannerForm({
  action,
  banner,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  banner?: BannerInit;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-6">
      {banner?.id && <input type="hidden" name="id" value={banner.id} />}

      <div className="rounded-2xl border border-rose-100 bg-cream p-5">
        <h2 className="mb-1 font-semibold text-ink">Banner image</h2>
        <p className="mb-4 text-xs text-ink-soft">
          Landscape, ~3000×1300px for the hero. See IMAGES.md for sizes.
        </p>
        <ImageUploader
          name="imageUrl"
          initial={banner?.imageUrl ? [banner.imageUrl] : []}
          multiple={false}
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-rose-100 bg-cream p-5">
        <Field label="Title" name="title" defaultValue={banner?.title ?? ""} />
        <div>
          <label className="text-sm font-medium text-ink">Subtitle</label>
          <textarea
            name="subtitle"
            rows={2}
            defaultValue={banner?.subtitle ?? ""}
            className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Button label" name="ctaLabel" defaultValue={banner?.ctaLabel ?? ""} placeholder="Shop now" />
          <Field label="Button link" name="ctaHref" defaultValue={banner?.ctaHref ?? ""} placeholder="/collections" />
          <div>
            <label className="text-sm font-medium text-ink">Text alignment</label>
            <select
              name="align"
              defaultValue={banner?.align ?? "left"}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={banner?.sortOrder?.toString() ?? "0"} />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={banner?.isActive ?? true}
            className="h-4 w-4 rounded border-rose-300 text-rose-600"
          />
          Active
        </label>
      </div>

      {state.error && (
        <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save banner"}
      </button>
    </form>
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
