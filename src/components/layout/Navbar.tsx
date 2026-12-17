import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'The Idea', href: '#the-idea' },
  { label: 'Opportunity Engine', href: '#opportunity-engine' },
  { label: 'Journey', href: '#journey' },
  { label: 'Human Signature', href: '#human-signature' },
  { label: 'Business Impact', href: '#business-impact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#10121D]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/10 text-[#A78BFA] transition-colors group-hover:border-[#A78BFA] group-hover:bg-[#A78BFA]/20">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span>SIGNATURE IQ</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#opportunity-engine"
            className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-4 py-1.5 text-xs font-medium tracking-wide text-purple-100 transition-all hover:border-[#A78BFA] hover:bg-[#A78BFA]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            Explore the experience
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/[0.06] bg-[#10121D]/95 md:hidden overflow-hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#opportunity-engine"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-4 py-2 text-sm font-medium text-purple-100"
              >
                Explore the experience
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
