"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
  { label: "Blog", href: "/blog" },
  { label: "Arsenal", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Unlock body scroll synchronously so the anchor jump isn't swallowed
  // by overflow:hidden before React re-renders.
  const close = useCallback(() => {
    document.body.style.overflow = "";
    setOpen(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Move focus into the dialog on open and back to the trigger on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      menuRef.current?.querySelector("button")?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  // Escape closes; Tab is trapped inside the dialog while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const focusables = menuRef.current.querySelectorAll<HTMLElement>("a[href], button");
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-sm">
        <div className="flex h-14 items-center justify-between px-[6vw]">
          <Link
            href="/"
            className="display text-[20px] tracking-[0.04em] text-paper transition-colors duration-200 hover:text-gold"
          >
            Sachini Dilrangi<span className="text-crimson">.</span>
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            <nav aria-label="Primary" className="flex items-center gap-7">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors duration-200 hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href={site.cvPath}
              download
              className="inline-flex min-h-11 items-center border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              CV ↓
            </a>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-11 items-center px-2 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors duration-200 hover:text-gold md:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-bg/95 backdrop-blur-md md:hidden"
        >
          <div className="flex h-14 items-center justify-between border-b border-line px-[6vw]">
            <span className="display text-[20px] tracking-[0.04em] text-paper">Menu</span>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 items-center px-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-gold"
            >
              Close
            </button>
          </div>
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-[6vw] py-8"
          >
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="group flex items-baseline gap-4 py-2"
              >
                <span className="font-mono text-xs text-gold">0{i + 1}</span>
                <span className="display text-[clamp(30px,8vw,52px)] leading-none text-paper transition-colors duration-200 group-hover:text-gold">
                  {link.label}
                </span>
              </Link>
            ))}
            <a
              href={site.cvPath}
              download
              onClick={close}
              className="mt-8 inline-flex min-h-11 w-fit items-center border border-line px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-paper transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              Download CV ↓
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
