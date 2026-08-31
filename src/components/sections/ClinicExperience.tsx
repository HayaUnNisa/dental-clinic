import { images } from "../../data/images";
import { Reveal } from "../ui/Reveal";

export function ClinicExperience() {
  return (
    <section className="relative h-[86vh] min-h-[560px] w-full overflow-hidden bg-[var(--color-ink)] lg:h-screen">
      <img
        src={images.experienceWide}
        alt="Interior of Dental Clinic's calm, modern treatment space"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/25 to-[var(--color-ink)]/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink)]/50 via-transparent to-transparent" />

      <div className="container-edge relative flex h-full flex-col justify-end pb-16 lg:flex-row lg:items-end lg:justify-between lg:pb-24">
        <Reveal y={40}>
          <h2 className="font-sans text-[13vw] font-extrabold uppercase leading-[0.9] tracking-tight text-[var(--color-ivory)] sm:text-[64px] lg:text-[68px] xl:text-[76px]">
            Dentistry
            <br />
            without the
            <br />
            <span className="font-serif-accent font-normal italic normal-case text-[var(--color-teal-soft)]">
              anxiety.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xs text-[14px] leading-relaxed text-[var(--color-ivory)]/70 lg:mt-0 lg:mb-3 lg:max-w-[280px]">
            Quiet rooms, unhurried appointments and a team that explains
            everything before it happens — designed for people who've
            avoided the dentist's chair, not just the ones who love it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
