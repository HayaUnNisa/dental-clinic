import { transformation } from "../../data/content";
import { images } from "../../data/images";
import { BeforeAfterSlider } from "../ui/BeforeAfterSlider";
import { Reveal } from "../ui/Reveal";

export function SmileTransformation() {
  return (
    <section id="results" className="bg-[var(--color-ink)] py-24 lg:py-36">
      <div className="container-edge">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
          {/* Oversized stacked headline */}
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-teal-soft)]">
                Featured Transformation
              </span>
              <h2 className="mt-6 font-sans text-[15vw] font-extrabold uppercase leading-[0.9] tracking-tight text-[var(--color-ivory)] sm:text-[64px] lg:text-[52px] xl:text-[60px]">
                Real
                <br />
                <span className="font-serif-accent font-normal italic normal-case text-[var(--color-teal-soft)]">
                  smiles.
                </span>
                <br />
                Real
                <br />
                results.
              </h2>
            </Reveal>
          </div>

          {/* Slider + info card */}
          <div className="relative mt-14 lg:col-span-7 lg:col-start-6 lg:mt-4">
            <Reveal delay={0.15} y={36}>
              <BeforeAfterSlider
                src={images.transformationAfter}
                alt="Patient smile before and after cosmetic treatment"
                className="aspect-[5/4]"
              />
            </Reveal>

            <Reveal delay={0.3}>
              <div className="relative z-10 -mt-10 ml-4 max-w-sm bg-[var(--color-ivory)] p-6 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.45)] sm:ml-8 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 hairline-b pb-3 text-[11px] uppercase tracking-[0.08em] text-[var(--color-teal)]">
                  <span>{transformation.treatment}</span>
                  <span className="text-[var(--color-grey)]">·</span>
                  <span className="text-[var(--color-grey)]">{transformation.duration}</span>
                </div>
                <p className="mt-3 text-[14px] italic leading-relaxed text-[var(--color-ink-soft)]">
                  {transformation.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
