import { clinic, footerTreatments, navLinks } from "../data/content";
import { FacebookIcon, InstagramIcon, TiktokIcon } from "./ui/SocialIcons";

const socials = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: TiktokIcon, label: "TikTok", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] pt-20 text-[var(--color-ivory)]">
      <div className="container-edge grid grid-cols-2 gap-x-8 gap-y-14 pb-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-ivory)]/35 text-[11px] font-semibold">
              {clinic.shortName}
            </span>
            <span className="font-serif-accent text-[17px]">{clinic.name}</span>
          </a>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[var(--color-ivory)]/55">
            Editorial-grade dentistry for people who've been putting off the
            visit. Fifteen years, one team, no surprises.
          </p>
          <div className="mt-7 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-ivory)]/20 text-[var(--color-ivory)]/70 transition-colors hover:border-[var(--color-teal-soft)] hover:text-[var(--color-teal-soft)]"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 lg:col-start-6">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-ivory)]/40">Treatments</p>
          <ul className="mt-4 space-y-2.5">
            {footerTreatments.map((t) => (
              <li key={t}>
                <a href="#treatments" className="text-[13px] text-[var(--color-ivory)]/65 transition-colors hover:text-[var(--color-ivory)]">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-ivory)]/40">Navigate</p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[13px] text-[var(--color-ivory)]/65 transition-colors hover:text-[var(--color-ivory)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1 lg:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-ivory)]/40">Contact</p>
          <div className="mt-4 space-y-2.5 text-[13px] text-[var(--color-ivory)]/65">
            <p>{clinic.address}</p>
            <p>
              <a href={clinic.phoneHref} className="transition-colors hover:text-[var(--color-ivory)]">
                {clinic.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${clinic.email}`} className="transition-colors hover:text-[var(--color-ivory)]">
                {clinic.email}
              </a>
            </p>
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.1em] text-[var(--color-ivory)]/40">Hours</p>
          <div className="mt-4 space-y-1.5 text-[13px] text-[var(--color-ivory)]/65">
            {clinic.hours.map((h) => (
              <p key={h.day} className="flex justify-between gap-6">
                <span>{h.day}</span>
                <span className="text-[var(--color-ivory)]/40">{h.time}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="container-edge flex flex-col items-center justify-between gap-4 border-t border-[var(--color-ivory)]/10 py-7 text-[12px] text-[var(--color-ivory)]/40 sm:flex-row">
        <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="transition-colors hover:text-[var(--color-ivory)]/70">Privacy Policy</a>
          <a href="#" className="transition-colors hover:text-[var(--color-ivory)]/70">Terms</a>
        </div>
      </div>
    </footer>
  );
}
