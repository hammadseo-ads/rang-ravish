"use client";

export default function DeleteButton({
  action,
  id,
  confirmText = "Are you sure you want to delete this? This cannot be undone.",
  label = "Delete",
  className = "",
}: {
  action: (fd: FormData) => void | Promise<void>;
  id: number;
  confirmText?: string;
  label?: string;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className={
          className ||
          "rounded-lg px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
        }
      >
        {label}
      </button>
    </form>
  );
}
