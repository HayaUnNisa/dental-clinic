import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { treatments } from "../../data/content";
import { images } from "../../data/images";
import { Reveal } from "../ui/Reveal";

type ImageKey = keyof typeof images;

export function Treatments() {
  const [active, setActive] = useState(0);
  const current = treatments[active];

  return (
    <section id="treatments" className="bg-[var(--color-ivory)] py-24 lg:py-36">
      <div className="container-edge">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 hairline-b pb-8">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-teal)]">
                Treatments
              </span>
              <h2 className="mt-4 font-serif-accent text-[38px] leading-[1.05] tracking-tight text-[var(--color-ink)] sm:text-[46px]">
                Care built around
                <br className="hidden sm:block" /> what you actually need.
              </h2>
            </div>
            <p className="max-w-xs text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
              Six core disciplines, one coordinated team — from a routine
              cleaning to a full smile rebuild.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 lg:grid lg:grid-cols-12 lg:gap-x-8">
          {/* Featured image panel */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--color-ink)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={images[current.image as ImageKey]}
                  alt={current.name}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--color-ink)]/85 to-transparent p-7 sm:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-teal-soft)]">
                      {current.duration}
                    </p>
                    <h3 className="mt-2 font-serif-accent text-[26px] text-[var(--color-ivory)]">
                      {current.name}
                    </h3>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--color-ivory)]/70">
                      {current.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Treatment list */}
          <div className="mt-2 lg:col-span-5 lg:mt-0">
            <ul>
              {treatments.map((t, i) => {
                const isActive = i === active;
                return (
                  <li key={t.id} className="hairline-t last:hairline-b">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`text-[12px] tabular-nums transition-colors ${
                            isActive ? "text-[var(--color-teal)]" : "text-[var(--color-grey)]"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span
                          className={`text-[19px] transition-all duration-300 sm:text-[22px] ${
                            isActive
                              ? "translate-x-1.5 font-medium text-[var(--color-ink)]"
                              : "text-[var(--color-ink-muted)]"
                          }`}
                        >
                          {t.name}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-all duration-300 ${
                          isActive
                            ? "translate-x-0 opacity-100 text-[var(--color-teal)]"
                            : "-translate-x-2 opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
