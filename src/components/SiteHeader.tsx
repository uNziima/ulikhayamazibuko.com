"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { nav } from "@/content/site";
import { Close, MenuLines } from "./Icons";
import { SayHi } from "./SayHi";

// Site header on ink. Desktop shows the nav inline; phones get a Say hi icon
// and a menu button that opens the same links in a panel.
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Close the phone menu whenever the page changes (adjusting state during
  // render, as React recommends, instead of in an effect)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  const isCurrent = (href: string) => !href.includes("#") && pathname === href;

  return (
    <div className="on-ink relative z-20 bg-ink text-paper">
      <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-5 lg:px-16 lg:py-7">
        <Link href="/" aria-label="Ulikhaya Mazibuko, home" className="flex min-h-11 items-center">
          <span className="um-mark text-paper" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-10 text-base font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="inline-block py-3 no-underline decoration-clay-light decoration-2 underline-offset-8 hover:text-clay-light aria-[current=page]:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <SayHi variant="pill" />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <SayHi variant="icon" />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink-line"
          >
            {menuOpen ? <Close /> : <MenuLines />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="phone-menu"
          aria-label="Main"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setMenuOpen(false);
              menuButton.current?.focus();
            }
          }}
          className="settle border-t border-ink-line px-6 pb-6 lg:hidden"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-ink-line">
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center font-display text-2xl font-semibold tracking-tight no-underline aria-[current=page]:text-clay-light"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
