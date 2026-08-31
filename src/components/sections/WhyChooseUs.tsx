import { Cpu, HeartHandshake, Award, UserCheck, Receipt, Coffee } from "lucide-react";
import { benefits } from "../../data/content";
import { images } from "../../data/images";
import { Reveal, RevealImage } from "../ui/Reveal";

const icons = [Cpu, HeartHandshake, Award, UserCheck, Receipt, Coffee];

export function WhyChooseUs() {
  return (
    <section className="bg-[var(--color-ivory)] py-24 lg:py-36">
      <div className="container-edge">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <RevealImage className="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px]">
              <img
                src={images.whyChooseUs}
                alt="Calm, minimal treatment room at Dental Clinic"
                className="h-full w-full object-cover"
              />
            </RevealImage>
          </div>

          <div className="mt-14 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:flex lg:flex-col lg:justify-center">
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-teal)]">
                Why Choose Us
              </span>
              <h2 className="mt-5 max-w-md font-serif-accent text-[34px] leading-[1.1] tracking-tight text-[var(--color-ink)] sm:text-[40px]">
                The details you'd expect from a clinic twice our size.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2">
              {benefits.map((b, i) => {
                const Icon = icons[i];
                return (
                  <Reveal key={b.title} delay={i * 0.06}>
                    <Icon size={20} strokeWidth={1.5} className="text-[var(--color-teal)]" />
                    <h3 className="mt-3 text-[15px] font-medium text-[var(--color-ink)]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-muted)]">
                      {b.description}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
