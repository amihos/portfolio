"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

const initial: ContactState = { status: "idle", message: "" };

const field =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-lg bg-teal-50 p-4 text-teal-900 dark:bg-teal-950 dark:text-teal-100">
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
          <input id="name" name="name" autoComplete="name" required maxLength={100} className={field} />
        </Field>
        <Field label="Email" name="email" error={state.errors?.email?.[0]}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
        </Field>
      </div>
      <Field label="Message" name="message" error={state.errors?.message?.[0]}>
        <textarea id="message" name="message" rows={5} required maxLength={4000} className={field} />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-teal-700 px-5 py-2.5 font-medium text-white hover:bg-teal-800 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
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
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && <p className="text-sm text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}
