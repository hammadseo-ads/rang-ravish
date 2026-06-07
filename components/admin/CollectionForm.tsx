"use client";

import { useActionState } from "react";
import ImageUploader from "./ImageUploader";
import type { ActionState } from "@/app/admin/actions";

type CollectionInit = {
  id?: number;
  name?: string;
  slug?: string;
  description?: string | null;
  imageUrl?: string | null;
  sortOrder?: number;
  isActive?: boolean;
  isFeatured?: boolean;
};

export default function CollectionForm({
  action,
  collection,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  collection?: CollectionInit;
}) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-6">
      {collection?.id && <input type="hidden" name="id" value={collection.id} />}

      <div className="rounded-2xl border border-rose-100 bg-cream p-5">
        <h2 className="mb-4 font-semibold text-ink">Cover image</h2>
        <ImageUploader
          name="imageUrl"
          initial={collection?.imageUrl ? [collection.imageUrl] : []}
          multiple={false}
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-rose-100 bg-cream p-5">
        <div>
          <label className="text-sm font-medium text-ink">Name</label>
          <input
            name="name"
            required
            defaultValue={collection?.name}
            className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink">
            URL slug (optional)
          </label>
          <input
            name="slug"
            defaultValue={collection?.slug}
            placeholder="spring-blossoms"
            className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink">Description</label>
          <textarea
            name="description"
            rows={3}
            defaultValue={collection?.description ?? ""}
            className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink">Sort order</label>
          <input
            name="sortOrder"
            type="number"
            defaultValue={collection?.sortOrder?.toString() ?? "0"}
            className="mt-1.5 w-32 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          />
        </div>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={collection?.isActive ?? true}
              className="h-4 w-4 rounded border-rose-300 text-rose-600"
            />
            Active
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              name="isFeatured"
              defaultChecked={collection?.isFeatured ?? false}
              className="h-4 w-4 rounded border-rose-300 text-rose-600"
            />
            Featured on home
          </label>
        </div>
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
        {pending ? "Saving…" : "Save collection"}
      </button>
    </form>
  );
}
