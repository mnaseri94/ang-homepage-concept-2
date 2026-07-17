"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { navigation } from "@/data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    firstLinkRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-paper/95 backdrop-blur border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto flex items-center justify-between px-6 md:px-10 h-[76px]">
        <a href="#top" className="font-head font-bold text-xl tracking-tight text-ink">
          ANG
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline font-head text-[13px] uppercase tracking-wide text-ink/75 hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <button
            type="button"
            aria-label="Search (not yet connected)"
            className="text-ink/70 hover:text-ink transition-colors"
          >
            <Search size={18} />
          </button>
          <span className="eyebrow text-ink/50">EN</span>
          <a
            href="#contact"
            className="bg-ink text-paper font-head text-[13px] uppercase tracking-wide px-5 py-2.5 hover:bg-petrol transition-colors"
          >
            Request Samples
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden text-ink p-2"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="lg:hidden fixed inset-0 top-[76px] bg-paper flex flex-col justify-between px-6 pb-10 pt-6 overflow-y-auto"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                ref={i === 0 ? firstLinkRef : undefined}
                onClick={() => setMenuOpen(false)}
                className="font-head font-semibold text-2xl text-ink py-3.5 border-b border-line"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-8 inline-flex items-center justify-center bg-ink text-paper font-head text-sm uppercase tracking-wide px-6 py-4 w-full"
          >
            Request Samples
          </a>
        </div>
      )}
    </header>
  );
}
