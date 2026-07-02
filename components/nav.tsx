"use client";

import { useState } from "react";
import Rings from "./ring";

const LINKS = [
  { label: "Learn", href: "#learn" },
  { label: "Research", href: "#research" },
  { label: "Book a Session", href: "#book" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <Rings className="w-7 h-7 transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-display text-lg tracking-tight text-ink">
            Secure Base
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/80 hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-ink text-sm border border-ink/20 rounded-full px-4 py-1.5"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-ink/80"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}