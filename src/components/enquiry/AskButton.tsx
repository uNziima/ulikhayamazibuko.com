"use client";

import type { ReactNode } from "react";
import { whatsappLink } from "@/content/site";
import { useEnquiry } from "./EnquiryProvider";

// A link to WhatsApp that, once the page's JavaScript is running, opens the
// message form instead. If scripts fail, it still works as a WhatsApp link.
export function AskButton({
  topic,
  message,
  className,
  children,
}: {
  topic: string;
  message: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useEnquiry();
  const whatsapp = whatsappLink(`Hi Ulikhaya, ${message.charAt(0).toLowerCase()}${message.slice(1)}`);
  return (
    <a
      href={whatsapp}
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        open({ topic, message, whatsapp });
      }}
    >
      {children}
    </a>
  );
}
