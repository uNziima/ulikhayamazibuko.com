"use client";

import { useEffect, useId, useRef, useState } from "react";
import { contacts, site, whatsappLink } from "@/content/site";
import { useEnquiry } from "./enquiry/EnquiryProvider";
import { ArrowUpRight, ChatBubble, Close, Tick } from "./Icons";

type Variant = "pill" | "icon" | "block" | "outline";

// The "Say hi" button and its contact sheet. The sheet is a small non-modal
// dialog: focus moves into it when it opens, Escape or a click outside closes
// it, and focus goes back to the button that opened it.
export function SayHi({
  variant = "pill",
  opens = "down",
  align = "right",
}: {
  variant?: Variant;
  opens?: "down" | "up";
  align?: "right" | "left";
}) {
  const [open, setOpen] = useState(false);
  const openEnquiry = useEnquiry();
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const sheetId = useId();

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const trigger = {
    pill: "inline-flex h-12 items-center rounded-full bg-paper px-6 text-base font-medium text-ink",
    icon: "grid size-11 place-items-center rounded-full border border-ink-line text-paper",
    block: "flex h-14 w-full items-center justify-between rounded-xl bg-paper px-5 text-lg font-medium text-ink",
    outline:
      "flex h-14 w-full items-center justify-between rounded-xl border border-paper/30 px-5 text-[1.0625rem] font-medium text-paper lg:h-[52px] lg:w-auto lg:rounded-full lg:px-6 lg:text-base",
  }[variant];

  return (
    <div ref={wrapRef} className={variant === "block" || variant === "outline" ? "relative w-full lg:w-auto" : "relative"}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? sheetId : undefined}
        aria-label={variant === "icon" ? "Say hi" : undefined}
        onClick={() => setOpen((o) => !o)}
        className={`${trigger} cursor-pointer`}
      >
        {variant !== "icon" && "Say hi"}
        {variant !== "pill" && <ChatBubble className={variant === "outline" ? "lg:hidden" : undefined} />}
      </button>

      {open && (
        <div
          id={sheetId}
          role="dialog"
          aria-labelledby={titleId}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className={`settle absolute ${align === "left" ? "left-0" : "right-0"} z-30 w-[min(360px,calc(100vw-48px))] rounded-xl bg-paper px-6 pt-5 pb-3 text-ink shadow-[0_18px_48px_rgba(0,0,0,.4)] ${
            opens === "down" ? "top-full mt-3" : "bottom-full mb-3"
          }`}
        >
          <div className="flex items-center justify-between">
            <h2 id={titleId} className="font-display text-2xl font-semibold tracking-tight">
              Say hi
            </h2>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-sand">
              <Close />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              triggerRef.current?.focus();
              openEnquiry({ topic: "General", whatsapp: whatsappLink() });
            }}
            className="mt-2 flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl bg-ink px-4 text-base font-medium text-paper hover:bg-ink-raised"
          >
            Send a message
            <ChatBubble />
          </button>
          <ul className="mt-2">
            {contacts.map((c) => (
              <li key={c.label} className="border-t border-sand">
                <a href={c.href} className="flex min-h-[52px] items-center justify-between gap-3 text-base no-underline hover:text-clay">
                  <span className="text-slate">{c.label}</span>
                  <span className="flex items-center gap-2 font-medium">
                    {c.value}
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <SheetExtras />
        </div>
      )}
    </div>
  );
}

// Local time and a copy-email button, at the foot of the sheet
function SheetExtras() {
  const [time, setTime] = useState<string | null>(null);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-ZA", { timeZone: site.timeZone, hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(""), 3000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  };

  return (
    <div className="flex items-center justify-between border-t border-sand py-3">
      <span className="text-sm text-slate">{time ? `${time} SAST` : "\u00a0"}</span>
      <button type="button" onClick={copy} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium hover:bg-sand">
        {copied === "ok" && <Tick size={16} className="text-clay" />}
        {copied === "ok" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {copied === "ok" ? "Email address copied" : copied === "fail" ? "Could not copy. Use the Email link above." : ""}
      </span>
    </div>
  );
}
