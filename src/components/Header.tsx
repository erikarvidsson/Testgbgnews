"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Nöje", href: "/kategori/noje" },
  { label: "Krogar", href: "/kategori/krogar" },
  { label: "Konserter", href: "/kategori/konserter" },
  { label: "Nattliv", href: "/kategori/nattliv" },
  { label: "Mat", href: "/kategori/mat" },
  { label: "Kultur", href: "/kategori/kultur" },
  { label: "Sport", href: "/kategori/sport" },
  { label: "Evenemang", href: "/evenemang" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const today = new Date().toLocaleDateString("sv-SE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-[#fafaf8] border-b border-gray-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-gray-200 py-1.5 px-4 flex items-center justify-between text-[11px] text-gray-500 font-['Inter']">
        <span className="capitalize">{today}</span>
        <span className="font-semibold tracking-wider uppercase text-[10px]">Göteborg, Sverige</span>
        <div className="flex items-center gap-3">
          <Link href="/evenemang" className="hover:text-gray-900 transition-colors">Evenemang</Link>
          <span className="text-gray-300">|</span>
          <Link href="/om-oss" className="hover:text-gray-900 transition-colors">Om oss</Link>
        </div>
      </div>

      {/* Masthead */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-200">
        <button
          className="lg:hidden p-1 text-gray-600 hover:text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Meny"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>

        <Link href="/" className="flex-1 text-center lg:flex-none">
          <h1 className="font-serif font-black text-3xl md:text-4xl lg:text-5xl tracking-tight leading-none text-[#0a0a0a]">
            GBG NU
          </h1>
          <div className="text-[9px] tracking-[0.3em] uppercase text-gray-400 font-['Inter'] mt-0.5">
            Göteborgs puls
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <button className="hidden lg:flex items-center gap-1.5 text-xs font-['Inter'] bg-[#c8102e] text-white px-3 py-1.5 hover:bg-[#a50d26] transition-colors">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Sök
          </button>
          <button className="lg:hidden p-1 text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Nav */}
      <nav className={`${menuOpen ? "block" : "hidden"} lg:block`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-0 border-b border-gray-200">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`
                px-4 py-2.5 lg:py-2 text-[11px] font-['Inter'] font-semibold tracking-widest uppercase
                text-gray-700 hover:text-[#c8102e] transition-colors
                ${i < navLinks.length - 1 ? "lg:border-r lg:border-gray-200" : ""}
                border-b lg:border-b-0 border-gray-100
              `}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
