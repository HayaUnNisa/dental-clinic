import { Star, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { heroFloatingFacts } from "../../data/content";
import { images } from "../../data/images";
import { Reveal } from "../ui/Reveal";

const chipPositions = [
  "left-[-6%] top-[10%] lg:left-[-14%]",
  "left-[-4%] bottom-[16%] lg:left-[-10%]",
  "right-[4%] bottom-[-6%] lg:right-[-8%]",
];

function FloatingChip({ label, className, delay }: { label: string; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute z-30 hidden rounded-[6px] bg-[var(--color-paper)] px-4 py-2.5 shadow-[0_12px_30px_-10px_rgba(20,24,26,0.35)] sm:block ${className}`}
    >
      <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--color-ink-soft)]">
        {label}
      </span>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[var(--color-ink)] pb-20 pt-[132px] lg:pb-28 lg:pt-[168px]">
      {/* faint texture */}
      <div className="pointer-events-none absolute inset-0 grain" />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-teal-soft), transparent 70%)" }}
      />

      <div className="container-edge relative lg:grid lg:grid-cols-12 lg:gap-x-6">
        {/* Text block */}
        <div className="relative z-10 lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <Reveal>
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-teal-soft)]">
              Premium Dental Care — Meridian District
            </p>
          </Reveal>

          <h1 className="font-sans text-[15vw] leading-[0.92] tracking-[-0.02em] text-[var(--color-ivory)] sm:text-[9vw] lg:text-[5.6vw] xl:text-[80px]">
            <Reveal as="span" className="block font-extrabold">
              CONFIDENT
            </Reveal>
            <Reveal as="span" className="block font-extrabold" delay={0.08}>
              SMILES
            </Reveal>
            <Reveal as="span" delay={0.16} className="block">
              <span className="font-serif-accent text-[0.62em] italic font-normal text-[var(--color-teal-soft)]">
                start here.
              </span>
            </Reveal>
          </h1>

          <Reveal delay={0.28}>
            <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-[var(--color-ivory)]/65">
              Comprehensive, gentle dentistry from a team that's spent fifteen
              years perfecting the details most clinics skip.
            </p>
          </Reveal>

          <Reveal delay={0.36}>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ivory)] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-teal-soft)]"
              >
                Book Appointment
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[images.testimonialSofia, images.testimonialDaniel, images.testimonialPriya].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-9 w-9 rounded-full border-2 border-[var(--color-ink)] object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className="fill-[var(--color-teal-soft)] text-[var(--color-teal-soft)]" />
                    ))}
                  </div>
                  <p className="text-[12px] text-[var(--color-ivory)]/60">4.9 from 2,000+ patients</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Image block — overlaps the text column on large screens */}
        <div className="relative z-20 mt-14 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0 lg:-ml-4">
          <Reveal delay={0.2} y={40}>
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-[3/4]">
                <img
                  src={images.heroPortrait}
                  alt="Patient with a confident, natural smile at Dental Clinic"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>

              <FloatingChip label={heroFloatingFacts[0].label} className={chipPositions[0]} delay={0.9} />
              <FloatingChip label={heroFloatingFacts[1].label} className={chipPositions[1]} delay={1.05} />
              <FloatingChip label={heroFloatingFacts[2].label} className={chipPositions[2]} delay={1.2} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
