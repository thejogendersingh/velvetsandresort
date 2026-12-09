export const RESORT = {
  name: 'Velvet Sand Resort',
  shortName: 'Velvet Sand',
  tagline: 'Sam Sand Dunes, Jaisalmer',
  location: 'Sam Sand Dunes, Jaisalmer, Rajasthan',
  fullAddress: 'Sam Sand Dunes, Jaisalmer, Rajasthan',
  email: 'velvetsandresort@gmail.com',
  phoneDisplay: '+91 95872 68024',
  phoneHref: 'tel:+919587268024',
  whatsappNumber: '919587268024',
  domain: 'https://www.velvetsandresort.com',
  inventory: {
    totalTents: 18,
    allAc: true,
    withMiniFridge: 10,
    withoutMiniFridge: 8,
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
