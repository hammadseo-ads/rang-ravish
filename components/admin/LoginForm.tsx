"use client";

import { useActionState } from "react";
import { loginAction, type ActionState } from "@/app/admin/actions";

const initial: ActionState = {};

export default function LoginForm({ from }: { from: string }) {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="from" value={from} />
      <div>
        <label className="text-sm font-medium text-ink">Email</label>
        <input
          type="email"
          name="email"
          required
          autoFocus
          className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-ink">Password</label>
        <input
          type="password"
          name="password"
          required
          className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-rose-400"
        />
      </div>

      {state.error && (
        <p className="rounded-xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
