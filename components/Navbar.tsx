"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";

const navItems = [
  { label: "Neden ApiFort?", href: "/neden-apifort" },
  { label: "API Güvenliği", href: "#" },
  { label: "Çözümler", href: "#" },
  { label: "Modüller", href: "#" },
  { label: "Risk Scanner", href: "#" },
  { label: "Hakkımızda", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Kaynaklar", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-400/10 bg-[#07111f]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_25px_rgba(34,211,238,0.25)]">
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/10 blur-md" />
            <ShieldCheck className="relative z-10 h-7 w-7 text-cyan-300" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-3xl font-extrabold tracking-tight text-white">
              ApiFort
            </span>
            <span className="text-[11px] uppercase tracking-[0.28em] text-cyan-300/80">
              API Security
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative text-[17px] font-semibold text-white/90 transition duration-300 hover:text-cyan-300"
            >
              {item.label}
              <span className="absolute left-0 -bottom-2 h-[3px] w-0 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 xl:flex">
          <button className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/15 hover:shadow-[0_0_18px_rgba(34,211,238,0.25)]">
            TR
          </button>
          <Link
            href="#contact"
            className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200 hover:shadow-[0_0_40px_rgba(34,211,238,0.55)]"
          >
            Bize Ulaşın
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-200 transition hover:bg-cyan-300/15 xl:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-cyan-300/10 bg-[#07111f]/95 px-4 py-5 xl:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-xl border border-transparent px-3 py-3 text-base font-medium text-white/90 transition hover:border-cyan-300/20 hover:bg-cyan-400/10 hover:text-cyan-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3">
              <button className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
                TR
              </button>
              <Link
                href="#contact"
                className="rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                onClick={() => setIsOpen(false)}
              >
                Bize Ulaşın
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
