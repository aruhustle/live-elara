"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, navigation } from "@/data/site";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(91,58,46,0.08)] bg-[rgba(247,241,232,0.78)] backdrop-blur-xl">
      <div className="section-shell flex min-h-20 items-center justify-between gap-4">
        <Link
          href="#top"
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
        >
          <div className="overflow-hidden rounded-2xl border border-[rgba(91,58,46,0.08)] bg-white">
            <Image
              src={brand.logoLight}
              alt="ELARA logo"
              width={116}
              height={58}
              className="h-12 w-auto object-cover"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-heading text-2xl tracking-[0.22em] text-[color:var(--color-primary)]">
              ELARA
            </p>
            <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--color-primary)]/80">
              Live Above Ordinary
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[color:var(--color-ink)]/80 transition hover:text-[color:var(--color-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="rounded-full border border-[color:var(--color-primary)] bg-[color:var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--color-espresso)]"
          >
            Book a Stay
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(91,58,46,0.14)] text-[color:var(--color-primary)] md:hidden"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-[rgba(91,58,46,0.08)] bg-[#fbf6ef] md:hidden">
          <nav className="section-shell flex flex-col gap-5 py-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base font-medium text-[color:var(--color-ink)]/85"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[color:var(--color-primary)] px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Book a Stay
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
