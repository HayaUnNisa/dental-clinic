import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { clinic, navLinks } from "../data/content";
import { useScrolled } from "../hooks/useScrolled";

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5 shrink-0">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold tracking-wide ${
          dark
            ? "border-[var(--color-ivory)]/40 text-[var(--color-ivory)]"
            : "border-[var(--color-ink)]/25 text-[var(--color-ink)]"
        }`}
      >
        {clinic.shortName}
      </span>
      <span
        className={`font-serif-accent text-[17px] tracking-tight ${
          dark ? "text-[var(--color-ivory)]" : "text-[var(--color-ink)]"
        }`}
      >
        {clinic.name}
      </span>
    </a>
  );
}

export function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-ivory)]/90 backdrop-blur-md hairline-b"
          : "bg-transparent"
      }`}
    >
      <div className="container-edge flex h-[76px] items-center justify-between">
        <Logo dark={!scrolled} />

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                scrolled
                  ? "text-[var(--color-ink-soft)] hover:text-[var(--color-teal)]"
                  : "text-[var(--color-ivory)]/85 hover:text-[var(--color-ivory)]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className={`inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
              scrolled
                ? "bg-[var(--color-ink)] text-[var(--color-ivory)] hover:bg-[var(--color-teal-deep)]"
                : "bg-[var(--color-ivory)] text-[var(--color-ink)] hover:bg-white"
            }`}
          >
            Book Appointment
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-9 w-9 place-items-center lg:hidden ${
            scrolled ? "text-[var(--color-ink)]" : "text-[var(--color-ivory)]"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-[var(--color-ivory)] lg:hidden"
          >
            <nav className="container-edge flex flex-col gap-1 pb-6 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[var(--color-ink)]/8 py-3 text-[15px] text-[var(--color-ink-soft)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--color-ink)] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-ivory)]"
              >
                Book Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
