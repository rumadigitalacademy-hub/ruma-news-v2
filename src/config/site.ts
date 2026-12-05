// Central site settings for RUMA NEWS.

export const SITE = {
  name: 'RUMA NEWS',
  tagline: 'Northern News. Education. Opportunities.',
  description:
    'RUMA NEWS is a Nigerian digital publication covering Northern Nigeria news, education, scholarships, jobs, government opportunities and civil servants’ welfare information.',
  company: 'RUMAPRENEUR DIGITAL SOLUTIONS',
  founder: 'Ruqaiyatu Yerimah Mohammed',
  locale: 'en_NG',

  contact: {
    email: '',
    phone: '',
    whatsappLocal: '07031024651',
    whatsappIntl: '2347031024651',
    whatsapp: 'https://wa.me/2347031024651',
    whatsappMessage: 'Hello RUMA NEWS, I would like to get in touch.',
    address: 'Gombe, Nigeria',
  },

  social: {
    facebook: '',
    x: '',
    instagram: '',
    youtube: '',
  },
} as const;

// Keep advertising disabled until Google AdSense approval.
export const ADS = {
  enabled: false,
  publisherId: '',
} as const;

export const STAGE = 'Stage 1 — Foundation and Design';
