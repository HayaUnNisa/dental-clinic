import { ArrowUpRight, Phone } from "lucide-react";
import { clinic } from "../../data/content";
import { Reveal } from "../ui/Reveal";

export function AppointmentCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--color-teal-deep)] py-24 lg:py-32">
      <div
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-teal-soft), transparent 70%)" }}
      />

      <div className="container-edge relative lg:grid lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="font-serif-accent text-[40px] leading-[1.08] tracking-tight text-[var(--color-ivory)] sm:text-[52px] lg:text-[56px]">
              Your best smile can
              <br className="hidden sm:block" /> start today.
            </h2>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ivory)] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-ink)] transition-colors hover:bg-white"
              >
                Book Appointment
                <ArrowUpRight size={15} />
              </a>
              <a
                href={clinic.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ivory)]/35 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-ivory)] transition-colors hover:border-[var(--color-ivory)]"
              >
                <Phone size={14} />
                Call Clinic
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:border-l lg:border-[var(--color-ivory)]/15 lg:pl-10">
          <Reveal delay={0.15}>
            <div className="space-y-6 text-[13px] text-[var(--color-ivory)]/70">
              <div>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-teal-soft)]">Location</p>
                <p className="mt-1.5 leading-relaxed">{clinic.address}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-teal-soft)]">Hours</p>
                <div className="mt-1.5 space-y-1">
                  {clinic.hours.map((h) => (
                    <p key={h.day} className="flex justify-between gap-6 leading-relaxed">
                      <span>{h.day}</span>
                      <span className="text-[var(--color-ivory)]/50">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
