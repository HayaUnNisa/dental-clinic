import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "../../data/content";
import { images } from "../../data/images";
import { Reveal } from "../ui/Reveal";

type ImageKey = keyof typeof images;

export function Reviews() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const go = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="bg-[var(--color-ivory-deep)] py-24 lg:py-36">
      <div className="container-edge">
        <Reveal>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-teal)]">
            Patient Reviews
          </span>
        </Reveal>

        <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-x-10">
          {/* Portrait */}
          <div className="relative lg:col-span-4">
            <span className="pointer-events-none absolute -left-2 -top-8 font-serif-accent text-[110px] leading-none text-[var(--color-ink)]/[0.06] sm:text-[140px]">
              0{index + 1}
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[4/5] w-full max-w-sm overflow-hidden"
              >
                <img
                  src={images[current.image as ImageKey]}
                  alt={current.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quote */}
          <div className="mt-12 flex flex-col lg:col-span-7 lg:col-start-6 lg:mt-0 lg:justify-center">
            <Quote size={34} strokeWidth={1.25} className="text-[var(--color-teal)]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mt-5 font-serif-accent text-[24px] italic leading-[1.4] text-[var(--color-ink)] sm:text-[28px]">
                  “{current.quote}”
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[var(--color-teal)] text-[var(--color-teal)]" />
                    ))}
                  </div>
                  <span className="h-4 w-px bg-[var(--color-ink)]/15" />
                  <p className="text-[13px] text-[var(--color-ink-muted)]">
                    <span className="font-medium text-[var(--color-ink)]">{current.name}</span> — {current.treatment}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-ink)]/15 text-[var(--color-ink)] transition-colors hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-ink)]/15 text-[var(--color-ink)] transition-colors hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
              >
                <ArrowRight size={16} />
              </button>
              <span className="ml-2 text-[12px] tabular-nums text-[var(--color-grey)]">
                0{index + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
