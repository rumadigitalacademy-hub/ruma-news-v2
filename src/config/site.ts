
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
    whatsapp: '',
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
