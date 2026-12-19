"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { enquirySchema, fieldErrors, type FieldErrors } from "@/lib/enquiry";
import { ArrowUpRight, Close, Tick } from "../Icons";
import type { EnquiryRequest } from "./EnquiryProvider";
import { useTurnstile } from "./useTurnstile";

type State = { kind: "editing" } | { kind: "sending" } | { kind: "sent"; name: string } | { kind: "failed"; message: string };

// The message form, in a modal dialog. The browser's own <dialog> keeps
// keyboard focus inside it and closes it with Escape.
export function EnquiryDialog({ request, onClose }: { request: EnquiryRequest; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const ids = { title: useId(), name: useId(), reply: useId(), message: useId(), error: useId() };
  const [values, setValues] = useState({ name: "", replyTo: "", message: request.message ?? "", company: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<State>({ kind: "editing" });
  const { enabled: humanCheckOn, box: humanCheckBox, token: humanToken, failed: humanCheckFailed, reset: resetHumanCheck } = useTurnstile();

  const nameInput = useRef<HTMLInputElement>(null);
  const closeAfterSend = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    // showModal focuses the first button (Close), so move focus to the first field
    nameInput.current?.focus();
  }, []);

  useEffect(() => {
    if (state.kind === "sent") closeAfterSend.current?.focus();
  }, [state.kind]);

  const set = (field: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field in errors) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = { ...values, topic: request.topic, page: pathname, turnstileToken: humanToken ?? undefined };
    const check = enquirySchema.safeParse(payload);
    if (!check.success) {
      const found = fieldErrors(check.error);
      setErrors(found);
      const first = (["name", "replyTo", "message"] as const).find((k) => found[k]);
      if (first) document.getElementById(first === "name" ? ids.name : first === "replyTo" ? ids.reply : ids.message)?.focus();
      return;
    }
    if (humanCheckOn && !humanToken) {
      setState({ kind: "failed", message: humanCheckFailed ? "The human check couldn't load. Please use WhatsApp instead." : "Just a moment, the human check is still running. Try again in a second." });
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors };
      if (res.ok) {
        setState({ kind: "sent", name: values.name.trim().split(/\s+/)[0] });
        return;
      }
      if (data.fields) setErrors(data.fields);
      resetHumanCheck();
      setState({ kind: "failed", message: data.error ?? "Something went wrong. Please try again, or use WhatsApp." });
    } catch {
      resetHumanCheck();
      setState({ kind: "failed", message: "You seem to be offline. Please try again, or use WhatsApp." });
    }
  };

  const field = "w-full rounded-xl border bg-paper px-4 text-base text-ink placeholder:text-slate/70 focus-visible:border-ink";
  const fieldBorder = (k: keyof FieldErrors) => (errors[k] ? "border-clay" : "border-stone hover:border-ink");
  const sending = state.kind === "sending";

  return (
    <dialog
      ref={dialog}
      aria-labelledby={ids.title}
      onClose={onClose}
      onCancel={(e) => {
        if (sending) e.preventDefault();
      }}
      onClick={(e) => {
        // A click on the dark backdrop (the dialog element itself) closes it
        if (e.target === dialog.current && !sending) dialog.current?.close();
      }}
      className="settle m-auto max-h-[calc(100dvh-32px)] w-[min(520px,calc(100vw-32px))] overflow-y-auto rounded-2xl bg-paper p-0 text-ink shadow-[0_24px_64px_rgba(0,0,0,.45)] backdrop:bg-ink/70"
    >
      <div className="px-6 pt-5 pb-6 lg:px-8 lg:pt-6 lg:pb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="pt-1.5">
            <h2 id={ids.title} className="font-display text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.02em]">
              {state.kind === "sent" ? "Message sent" : "Send me a message"}
            </h2>
            {state.kind !== "sent" && <p className="mt-1.5 text-[0.9375rem] text-slate">About: {request.topic}</p>}
          </div>
          <button type="button" onClick={() => dialog.current?.close()} disabled={sending} aria-label="Close" className="grid size-11 flex-none cursor-pointer place-items-center rounded-full hover:bg-sand">
            <Close />
          </button>
        </div>

        {state.kind === "sent" ? (
          <div className="mt-5 flex flex-col gap-5" role="status">
            <p className="flex items-start gap-3 text-[1.0625rem] text-body">
              <Tick size={22} className="mt-0.5 flex-none text-clay" />
              <span>
                Thanks, {state.name}. Your message is in, and I usually reply within a day.
              </span>
            </p>
            <button ref={closeAfterSend} type="button" onClick={() => dialog.current?.close()} className="min-h-12 cursor-pointer self-start rounded-xl bg-ink px-6 text-base font-medium text-paper hover:bg-ink-raised">
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={ids.name} className="text-base font-semibold">
                Your name
              </label>
              <input
                ref={nameInput}
                id={ids.name}
                autoComplete="name"
                value={values.name}
                onChange={set("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${ids.name}-err` : undefined}
                className={`${field} ${fieldBorder("name")} min-h-12`}
              />
              {errors.name && (
                <p id={`${ids.name}-err`} className="text-sm text-clay-dark">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={ids.reply} className="text-base font-semibold">
                Email or WhatsApp number
              </label>
              <input
                id={ids.reply}
                autoComplete="email"
                inputMode="email"
                value={values.replyTo}
                onChange={set("replyTo")}
                aria-invalid={Boolean(errors.replyTo)}
                aria-describedby={`${ids.reply}-hint${errors.replyTo ? ` ${ids.reply}-err` : ""}`}
                className={`${field} ${fieldBorder("replyTo")} min-h-12`}
              />
              <p id={`${ids.reply}-hint`} className="text-sm text-slate">
                So I can reply. I don&apos;t use it for anything else.
              </p>
              {errors.replyTo && (
                <p id={`${ids.reply}-err`} className="text-sm text-clay-dark">
                  {errors.replyTo}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor={ids.message} className="text-base font-semibold">
                Message
              </label>
              <textarea
                id={ids.message}
                rows={4}
                value={values.message}
                onChange={set("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${ids.message}-err` : undefined}
                className={`${field} ${fieldBorder("message")} resize-y py-3 leading-relaxed`}
              />
              {errors.message && (
                <p id={`${ids.message}-err`} className="text-sm text-clay-dark">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Bots fill in every field. People never see this one. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
              </label>
            </div>

            {humanCheckOn && <div ref={humanCheckBox} />}

            {state.kind === "failed" && (
              <p id={ids.error} role="alert" className="rounded-xl bg-clay/10 px-4 py-3 text-[0.9375rem] text-clay-dark">
                {state.message}
              </p>
            )}

            <div className="mt-1 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <button
                type="submit"
                disabled={sending}
                className="min-h-12 cursor-pointer rounded-xl bg-ink px-6 text-base font-medium text-paper hover:bg-ink-raised disabled:cursor-wait disabled:opacity-70"
              >
                {sending ? "Sending…" : "Send message"}
              </button>
              <a href={request.whatsapp} className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-slate no-underline hover:text-clay">
                Prefer WhatsApp?
                <ArrowUpRight size={16} />
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
