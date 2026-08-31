import { ArrowUpRight } from "lucide-react";
import { trustStats } from "../../data/content";
import { images } from "../../data/images";
import { Reveal, RevealImage } from "../ui/Reveal";

export function TrustIntro() {
  return (
    <section id="about" className="bg-[var(--color-ivory)] py-24 lg:py-36">
      <div className="container-edge">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          {/* Headline + copy */}
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-teal)]">
                Our Approach
              </span>
              <h2 className="mt-5 font-serif-accent text-[38px] leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-[44px]">
                Dentistry designed around you.
              </h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                Every plan starts with listening — to what's bothering you,
                what you're hoping for, and how much time you actually have.
                We built the practice around that conversation, not the other
                way around.
              </p>
              <a
                href="#dentists"
                className="mt-8 inline-flex items-center gap-1.5 border-b border-[var(--color-ink)] pb-1 text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
              >
                Meet the team
                <ArrowUpRight size={14} />
              </a>
            </Reveal>
          </div>

          {/* Image, offset downward for rhythm */}
          <div className="mt-14 lg:col-span-4 lg:col-start-6 lg:mt-20">
            <RevealImage className="aspect-[4/5]">
              <img
                src={images.trustClinic}
                alt="Bright, modern treatment room at Dental Clinic"
                className="h-full w-full object-cover"
              />
            </RevealImage>
          </div>

          {/* Stats — vertical rhythm, not boxed cards */}
          <div className="mt-14 lg:col-span-3 lg:col-start-10 lg:mt-0">
            <dl>
              {trustStats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className={`py-6 ${i !== 0 ? "hairline-t" : ""} ${i === trustStats.length - 1 ? "hairline-b" : ""}`}>
                    <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--color-grey)]">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-serif-accent text-[40px] leading-none tracking-tight text-[var(--color-ink)]">
                      {stat.value}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
