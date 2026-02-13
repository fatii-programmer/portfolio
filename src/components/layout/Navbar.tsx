"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

const navLinks = [
  { name: "Home", href: "/", emoji: "🏠" },
  { name: "Projects", href: "/projects", emoji: "✨" },
  { name: "Services", href: "/services", emoji: "💝" },
  { name: "Contact", href: "/contact", emoji: "💌" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--card)]/80 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-xl font-bold text-[var(--purple-dark)] hover:scale-105 transition-transform"
          >
            Fatima ✿
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 ${
                  pathname === link.href
                    ? "bg-[var(--pink)] text-[#2d2d2d] shadow-md"
                    : "text-[var(--muted)] hover:bg-[var(--pink)]/30"
                }`}
              >
                <span className="mr-1">{link.emoji}</span>
                {link.name}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-full bg-[var(--border)] hover:bg-[var(--pink)]/30 transition-all hover:scale-110"
              aria-label="Toggle theme"
            >
              {mounted ? (theme === "light" ? "🌙" : "☀️") : "✨"}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-[var(--border)] hover:bg-[var(--pink)]/30 transition-all"
              aria-label="Toggle theme"
            >
              {mounted ? (theme === "light" ? "🌙" : "☀️") : "✨"}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[var(--purple-dark)] hover:bg-[var(--pink)]/30 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-[var(--border)] animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                    pathname === link.href
                      ? "bg-[var(--pink)] text-[#2d2d2d]"
                      : "text-[var(--muted)] hover:bg-[var(--pink)]/30"
                  }`}
                >
                  <span className="mr-2">{link.emoji}</span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
