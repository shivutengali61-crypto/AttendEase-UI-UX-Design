'use client';

import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/data/portfolio';
import { useTheme } from '@/components/ThemeProvider';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = !mounted || theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-14 items-center justify-between gap-4 rounded-full border border-black/10 bg-white/85 px-4 backdrop-blur-md transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0F1012]/85 sm:gap-8 sm:px-5">
          {/* Zone 1: Single-line Brand Wordmark with docked lime ring */}
          <a
            href="#home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-sm font-semibold tracking-tight text-[#0A0B0D] dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#5B7A00] bg-[#C8FF00]/20 font-mono text-[11px] font-semibold text-[#0A0B0D] dark:border-[#C8FF00] dark:bg-[#C8FF00]/10 dark:text-[#C8FF00]"
              aria-hidden="true"
            >
              {PROFILE.initials}
            </span>
            <span>{PROFILE.name}</span>
          </a>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866] dark:text-[#8E9299]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0A0B0D] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle & Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/[0.08] dark:text-white dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-full bg-[#C8FF00] px-4 py-2 text-xs font-semibold text-[#050505] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#d4ff33] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
            >
              Get in touch
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#0A0B0D] transition-colors hover:bg-black/5 dark:border-white/[0.08] dark:text-white dark:hover:bg-white/10 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 rounded-2xl border border-black/10 bg-white/95 p-4 shadow-lg backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0F1012]/95 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#0A0B0D] transition-colors hover:bg-black/5 dark:text-white dark:hover:bg-white/[0.06]"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#C8FF00] px-4 text-sm font-semibold text-[#050505]"
                >
                  Get in touch
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
