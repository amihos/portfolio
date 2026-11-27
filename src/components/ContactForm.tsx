"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

const initial: ContactState = { status: "idle", message: "" };

const field =
  "w-full rounded-sm border border-rule bg-sheet px-3 py-2.5 font-serif text-ink outline-none focus:border-link focus:ring-2 focus:ring-link/20 aria-invalid:border-red-700";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="flex items-center gap-3 border-l-4 border-signal bg-sheet p-4 font-serif">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={state.errors?.name?.[0]}>
          <input id="name" name="name" aria-invalid={!!state.errors?.name} autoComplete="name" required maxLength={100} className={field} />
        </Field>
        <Field label="Email" name="email" error={state.errors?.email?.[0]}>
          <input id="email" name="email" aria-invalid={!!state.errors?.email} type="email" autoComplete="email" required maxLength={200} className={field} />
        </Field>
      </div>
      <Field label="Message" name="message" error={state.errors?.message?.[0]}>
        <textarea id="message" name="message" aria-invalid={!!state.errors?.message} rows={5} required maxLength={4000} className={field} />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-sm bg-ink px-6 py-3 font-display font-semibold text-paper hover:bg-link disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="text-sm text-red-700">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="font-display font-semibold">
        {label}
      </label>
      {children}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
