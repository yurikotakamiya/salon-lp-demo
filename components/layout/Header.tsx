"use client";

import { useEffect, useState } from "react";
import { LineButton } from "@/components/ui/LineButton";

const navItems = [
  { href: "#concerns", label: "お悩み" },
  { href: "#services", label: "メニュー" },
  { href: "#pricing", label: "料金" },
  { href: "#access", label: "アクセス" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const onHero = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        onHero
          ? "bg-transparent"
          : "border-b border-cream-200/80 bg-cream-50/95 shadow-soft backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-end gap-6 px-5 sm:gap-8 sm:px-8 lg:px-10">
        <nav className="hidden items-center gap-8 lg:flex" aria-label="メイン">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs tracking-wide transition-colors duration-300 ${
                onHero
                  ? "text-white/90 hover:text-white"
                  : "text-ink-muted hover:text-accent"
              }`}
            >
              {item.label}
            </a>
          ))}
          <LineButton
            size="md"
            variant="line"
            className="!min-h-0 !px-6 !py-2.5 !text-xs"
          >
            予約する
          </LineButton>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
        >
          <span className="relative h-3 w-6">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`absolute left-0 h-px w-full transition-all duration-300 ${
                  onHero && !menuOpen ? "bg-white" : "bg-ink"
                } ${
                  menuOpen
                    ? i === 0
                      ? "top-1.5 rotate-45"
                      : i === 1
                        ? "opacity-0"
                        : "top-1.5 -rotate-45"
                    : i === 0
                      ? "top-0"
                      : i === 1
                        ? "top-1.5 opacity-100"
                        : "top-3"
                }`}
              />
            ))}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-5 py-10 lg:hidden">
          <nav className="flex flex-col gap-6" aria-label="モバイル">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-serif text-xl text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <LineButton size="lg" className="mt-4" />
          </nav>
        </div>
      )}
    </header>
  );
}
