"use client";

import { useActionState, useState } from "react";
import ImageUploader from "./ImageUploader";
import type { ActionState } from "@/app/admin/actions";

type VariantRow = { name: string; value: string; priceOverride: number | null };

type ProductInit = {
  id?: number;
  title?: string;
  slug?: string;
  description?: string | null;
  price?: number;
  compareAtPrice?: number | null;
  collectionId?: number | null;
  images?: string[];
  stockStatus?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  variants?: VariantRow[];
};

export default function ProductForm({
  action,
  collections,
  product,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  collections: { id: number; name: string }[];
  product?: ProductInit;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const [variants, setVariants] = useState<VariantRow[]>(
    product?.variants ?? [],
  );

  function addVariant() {
    setVariants((v) => [...v, { name: "", value: "", priceOverride: null }]);
  }
  function updateVariant(i: number, patch: Partial<VariantRow>) {
    setVariants((v) => v.map((row, idx) => (idx === i ? { ...row, ...patch } : row)));
  }
  function removeVariant(i: number) {
    setVariants((v) => v.filter((_, idx) => idx !== i));
  }

  return (
    <form action={formAction} className="space-y-6">
      {product?.id && <input type="hidden" name="id" value={product.id} />}
      <input type="hidden" name="variants" value={JSON.stringify(variants)} />

      {/* Images */}
      <Card title="Images">
        <ImageUploader name="images" initial={product?.images ?? []} multiple />
      </Card>

      {/* Basic info */}
      <Card title="Details">
        <Field label="Title" name="title" defaultValue={product?.title} required />
        <Field
          label="URL slug (optional — auto-generated from title)"
          name="slug"
          defaultValue={product?.slug}
          placeholder="cherry-blossom-bracelet"
        />
        <div>
          <label className="text-sm font-medium text-ink">Description</label>
          <textarea
            name="description"
            rows={5}
            defaultValue={product?.description ?? ""}
            className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
      </Card>

      {/* Pricing & organization */}
      <Card title="Pricing & organization">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Price (Rs.)"
            name="price"
            type="number"
            defaultValue={product?.price?.toString() ?? "0"}
            required
          />
          <Field
            label="Compare-at price (Rs., optional)"
            name="compareAtPrice"
            type="number"
            defaultValue={product?.compareAtPrice?.toString() ?? ""}
          />
          <div>
            <label className="text-sm font-medium text-ink">Collection</label>
            <select
              name="collectionId"
              defaultValue={product?.collectionId?.toString() ?? ""}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
            >
              <option value="">— None —</option>
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-ink">Stock</label>
            <select
              name="stockStatus"
              defaultValue={product?.stockStatus ?? "in_stock"}
              className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
            >
              <option value="in_stock">In stock</option>
              <option value="out_of_stock">Out of stock</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-6">
          <Checkbox label="Active (visible on store)" name="isActive" defaultChecked={product?.isActive ?? true} />
          <Checkbox label="Featured (show on home)" name="isFeatured" defaultChecked={product?.isFeatured ?? false} />
        </div>
      </Card>

      {/* Variants */}
      <Card title="Variants (optional)">
        <p className="text-sm text-ink-soft">
          e.g. <em>Color: Pink Blossom</em>, <em>Size: Adjustable</em>. Add a
          price override only if that option costs more.
        </p>
        <div className="mt-3 space-y-2">
          {variants.map((v, i) => (
            <div key={i} className="flex flex-wrap items-center gap-2">
              <input
                placeholder="Option (e.g. Color)"
                value={v.name}
                onChange={(e) => updateVariant(i, { name: e.target.value })}
                className="flex-1 rounded-xl border border-rose-200 px-3 py-2 text-sm outline-none focus:border-rose-400"
              />
              <input
                placeholder="Value (e.g. Pink)"
                value={v.value}
                onChange={(e) => updateVariant(i, { value: e.target.value })}
                className="flex-1 rounded-xl border border-rose-200 px-3 py-2 text-sm outline-none focus:border-rose-400"
              />
              <input
                placeholder="Price override"
                type="number"
                value={v.priceOverride ?? ""}
                onChange={(e) =>
                  updateVariant(i, {
                    priceOverride:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
                className="w-32 rounded-xl border border-rose-200 px-3 py-2 text-sm outline-none focus:border-rose-400"
              />
              <button
                type="button"
                onClick={() => removeVariant(i)}
                className="rounded-lg px-2 py-1 text-sm text-rose-700 hover:bg-rose-50"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addVariant}
          className="mt-3 rounded-full border border-rose-200 px-4 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
        >
          + Add option
        </button>
      </Card>

      {state.error && (
        <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
          {state.error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save product"}
        </button>
      </div>
    </form>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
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
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
      />
    </div>
  );
}

function Checkbox({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-ink">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-rose-300 text-rose-600 focus:ring-rose-400"
      />
      {label}
    </label>
  );
}
