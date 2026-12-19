"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { EnquiryDialog } from "./EnquiryDialog";

export type EnquiryRequest = {
  /** Short label saved with the enquiry, e.g. "Professional package" */
  topic: string;
  /** Text the message box starts with */
  message?: string;
  /** The WhatsApp link offered as an alternative inside the form */
  whatsapp: string;
};

const EnquiryContext = createContext<((req: EnquiryRequest) => void) | null>(null);

/** Opens the message form from anywhere on the page */
export function useEnquiry() {
  const open = useContext(EnquiryContext);
  if (!open) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return open;
}

// One message form for the whole site. Buttons ask it to open with a topic;
// when it closes, focus goes back to the button that opened it.
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<(EnquiryRequest & { key: number }) | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((req: EnquiryRequest) => {
    opener.current = document.activeElement as HTMLElement | null;
    setRequest({ ...req, key: Date.now() });
  }, []);

  const close = useCallback(() => {
    setRequest(null);
    opener.current?.focus();
  }, []);

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      {request && <EnquiryDialog key={request.key} request={request} onClose={close} />}
    </EnquiryContext.Provider>
  );
}
