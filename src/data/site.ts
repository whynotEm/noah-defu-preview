import type { Language } from './paths';

const brand = 'Noah Defu';
const polishName = 'Gabinet Medycyny Chińskiej';

export const clinic = {
  brand,
  polishName,
  fullName: `${brand} ${polishName}`,
  chineseName: '诺亚中医馆',
  address: {
    street: 'Aleje Jerozolimskie 25',
    postalCity: '00-508 Warszawa',
    country: 'Poland',
  },
  email: 'noahdefutcm@gmail.com',
  phoneDisplay: '22 428 40 56',
  // International prefix and full number require clinic confirmation.
  phoneHref: 'tel:224284056',
  facebook: 'https://www.facebook.com/chinskilekarz',
  instagram: null as string | null,
  legalLinks: [] as { label: string; href: string }[],
} as const;

export const doctor = {
  image: 'noah-defu/doctor/doctor_portrait_authorized.png',
} as const;

// Only the two redacted translations from the v1.3 pack are public.
export const certificates = [
  { id: 'training', file: '01_professional_training_translation_privacy_safe.jpg', width: 1480, height: 1000 },
  { id: 'education', file: '02_education_translation_privacy_safe.jpg', width: 1000, height: 1390 },
] as const;

export const serviceImages = {
  acupuncture: 'noah-defu/services/acupuncture_social_cropped.jpg',
  massage: 'noah-defu/services/tuina_massage_social_cropped.jpg',
  cupping: 'noah-defu/services/cupping_social_cropped.jpg',
} as const;

export const images = {
  logo: 'noah-defu/logo/noah_defu_logo.png',
  hero: 'hero-clinic.webp',
  about: 'about-clinic.webp',
} as const;

const mapQuery = encodeURIComponent(
  [clinic.fullName, clinic.address.street, clinic.address.postalCity, clinic.address.country].join(', ')
);

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbedUrl = (language: Language) =>
  `https://www.google.com/maps?q=${mapQuery}&hl=${language === 'zh' ? 'zh-CN' : language}&z=16&output=embed`;
