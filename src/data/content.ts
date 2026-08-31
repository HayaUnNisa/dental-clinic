export const clinic = {
  name: "Dental Clinic",
  shortName: "DC",
  phone: "+1 (555) 019-2847",
  phoneHref: "tel:+15550192847",
  email: "hello@dentalclinic.com",
  address: "128 Ivory Lane, Suite 4, Meridian District",
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our Dentists", href: "#dentists" },
  { label: "Results", href: "#results" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const heroFloatingFacts = [
  { label: "15+ Years Experience" },
  { label: "Advanced Dentistry" },
  { label: "4.9 Patient Rating" },
];

export const trustStats = [
  { value: "10K+", label: "Happy Patients" },
  { value: "15+", label: "Years Experience" },
  { value: "4.9/5", label: "Patient Rating" },
  { value: "20+", label: "Dental Treatments" },
];

export type Treatment = {
  id: string;
  name: string;
  description: string;
  duration: string;
  image: string;
};

export const treatments: Treatment[] = [
  {
    id: "general",
    name: "General Dentistry",
    description:
      "Routine exams, cleanings and preventive care that keep small issues from becoming big ones.",
    duration: "30–45 min",
    image: "treatmentGeneral",
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    description:
      "Professional-grade whitening for a brighter, natural-looking smile in a single visit.",
    duration: "60 min",
    image: "treatmentWhitening",
  },
  {
    id: "implants",
    name: "Dental Implants",
    description:
      "Permanent, natural-feeling tooth replacement built on precision implant dentistry.",
    duration: "Multi-visit",
    image: "treatmentImplants",
  },
  {
    id: "aligners",
    name: "Invisalign / Clear Aligners",
    description:
      "Discreet, comfortable teeth straightening designed around your everyday life.",
    duration: "6–18 months",
    image: "treatmentAligners",
  },
  {
    id: "cosmetic",
    name: "Cosmetic Dentistry",
    description:
      "Veneers, bonding and contouring — refined, tailored changes for a confident smile.",
    duration: "Varies",
    image: "treatmentCosmetic",
  },
  {
    id: "root-canal",
    name: "Root Canal Treatment",
    description:
      "Gentle, modern endodontic care that saves the tooth and removes the pain.",
    duration: "45–90 min",
    image: "treatmentRootCanal",
  },
];

export const transformation = {
  treatment: "Porcelain Veneers + Whitening",
  duration: "3 visits · 5 weeks",
  description:
    "“I'd avoided smiling in photos for years. Five weeks later, I can't stop.” — a full smile refresh combining whitening with eight custom veneers.",
  patient: "Real patient result",
};

export type Dentist = {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
};

export const dentists: Dentist[] = [
  {
    id: "whitfield",
    name: "Dr. Marcus Whitfield",
    role: "Oral Surgery & Implants",
    experience: "18 Years Experience",
    bio: "Marcus leads our implant and surgical practice, known among patients for his calm, exacting hand and straightforward chairside manner.",
    image: "dentistWhitfield",
  },
  {
    id: "hart",
    name: "Dr. Amelia Hart",
    role: "Cosmetic & Restorative Dentistry",
    experience: "12 Years Experience",
    bio: "Amelia trained in London before specializing in smile design — she treats every case as a collaboration between dentistry and art.",
    image: "dentistHart",
  },
  {
    id: "reyes",
    name: "Dr. Julian Reyes",
    role: "Orthodontics & Invisalign",
    experience: "9 Years Experience",
    bio: "Julian focuses on clear aligner therapy and bite correction, with a particular interest in treatment plans that fit busy lives.",
    image: "dentistReyes",
  },
];

export const benefits = [
  {
    title: "Advanced Technology",
    description: "Digital scanning, 3D imaging and guided precision at every stage of care.",
  },
  {
    title: "Gentle Treatment",
    description: "Anxiety-aware techniques and sedation options for a calmer visit.",
  },
  {
    title: "Experienced Dentists",
    description: "A senior team with decades of combined specialist practice.",
  },
  {
    title: "Personalized Care",
    description: "Treatment plans built around your goals, timeline and budget.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear estimates up front — no surprises at checkout.",
  },
  {
    title: "Comfortable Environment",
    description: "A studio-quiet space designed to feel nothing like a clinic.",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  treatment: string;
  quote: string;
  rating: number;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "sofia",
    name: "Sofia Bennett",
    treatment: "Invisalign, 11 months",
    quote:
      "I researched five clinics before choosing this one, and it was obvious within the first consult. Dr. Reyes mapped out exactly what to expect, month by month — no surprises, no upsells. My teeth moved almost exactly on schedule.",
    rating: 5,
    image: "testimonialSofia",
  },
  {
    id: "daniel",
    name: "Daniel Kim",
    treatment: "Dental Implants",
    quote:
      "I'd put off replacing a missing molar for three years out of sheer dread. The team talked me through every step before it happened, and the recovery was nothing like I'd braced myself for. Wish I'd come sooner.",
    rating: 5,
    image: "testimonialDaniel",
  },
  {
    id: "priya",
    name: "Priya Nandan",
    treatment: "Teeth Whitening",
    quote:
      "Booked a whitening session before a wedding on a whim. Left with the kind of natural, not-too-white result I didn't think was possible in one visit. Already booked my six-month cleaning.",
    rating: 5,
    image: "testimonialPriya",
  },
];

export const footerTreatments = treatments.map((t) => t.name);
