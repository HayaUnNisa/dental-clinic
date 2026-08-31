/**
 * Curated stock photography (Unsplash).
 * Swap these for licensed, real clinic/patient photography before launch —
 * the before/after pairing in particular uses representative imagery and
 * should be replaced with real, consented patient results.
 */
const unsplash = (id: string, w: number, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  heroPortrait: unsplash("k8QDu7lDP_A", 1400), // woman smiling, natural headshot
  heroClinicDetail: unsplash("O00CiqRgM14", 1000), // dental chair, purple/white
  trustClinic: unsplash("MCSmR0mw1CU", 1200), // dental room, chair + light
  trustDetail: unsplash("dNJp2dcHUoY", 900), // clinic interior, tools

  treatmentFeatured: unsplash("u-z6s-gnYDQ", 1400), // dental equipment + monitor
  treatmentGeneral: unsplash("Fdku_oMrDvk", 900),
  treatmentWhitening: unsplash("glPVwPr1FKo", 900), // close up white teeth
  treatmentImplants: unsplash("CgcbCvIlbdE", 900),
  treatmentAligners: unsplash("mEZ3PoFGs_k", 900), // closeup smiling woman
  treatmentCosmetic: unsplash("odfdtDItnT4", 900),
  treatmentRootCanal: unsplash("dNJp2dcHUoY", 900),

  transformationAfter: unsplash("glPVwPr1FKo", 1400),

  dentistWhitfield: unsplash("Cdf2fX9ahRE", 1200), // senior male, grey hair/beard
  dentistHart: unsplash("Nh99UU7kUvc", 1200), // female, white coat
  dentistReyes: unsplash("eyMWJKHryic", 1200), // confident male, arms crossed

  whyChooseUs: unsplash("odfdtDItnT4", 1300), // bright empty modern room

  experienceWide: unsplash("dNJp2dcHUoY", 1800), // full-bleed interior
  experienceDetail: unsplash("Fdku_oMrDvk", 900),

  testimonialSofia: unsplash("k8QDu7lDP_A", 900),
  testimonialDaniel: unsplash("4N9KfayUiIc", 900),
  testimonialPriya: unsplash("mEZ3PoFGs_k", 900),

  ctaBackground: unsplash("MCSmR0mw1CU", 1800),
};
