import { dentists } from "../../data/content";
import { images } from "../../data/images";
import { Reveal } from "../ui/Reveal";

type ImageKey = keyof typeof images;

export function Dentists() {
  return (
    <section id="dentists" className="bg-[var(--color-ivory)] py-24 lg:py-36">
      <div className="container-edge">
        <Reveal>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
            <h2 className="font-serif-accent text-[38px] leading-[1.05] tracking-tight text-[var(--color-ink)] sm:text-[46px]">
              Meet the dentists.
            </h2>
            <p className="max-w-xs text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
              A senior team, not a rotating roster — the specialist who plans
              your treatment is the one who delivers it.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-px bg-[var(--color-ink)]/8 sm:grid-cols-3">
          {dentists.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.1} className="bg-[var(--color-ivory)]">
              <div className="group relative aspect-[3/4] overflow-hidden">
                <img
                  src={images[d.image as ImageKey]}
                  alt={d.name}
                  className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 lg:grayscale lg:group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-[var(--color-ink)]/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-teal-soft)]">
                    {d.experience}
                  </p>
                  <h3 className="mt-2 font-serif-accent text-[24px] text-[var(--color-ivory)]">
                    {d.name}
                  </h3>
                  <p className="text-[13px] text-[var(--color-ivory)]/70">{d.role}</p>

                  <div className="grid grid-rows-[1fr] transition-all duration-500 ease-out lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-[13px] leading-relaxed text-[var(--color-ivory)]/80">
                      <span className="block pt-3">{d.bio}</span>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
