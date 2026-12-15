
// RUMA NEWS navigation settings.
// Add links here only when the corresponding pages exist.

export const MAIN_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Latest News', href: '/news' },
  { label: 'Northern Nigeria', href: '/category/northern-nigeria-news' },
  { label: 'Education', href: '/category/education' },
  { label: 'Scholarships', href: '/category/scholarships' },
  { label: 'Jobs', href: '/category/jobs-and-recruitment' },
  { label: 'Civil Servants', href: '/civil-servants-welfare' },
  { label: 'Allowance Tracker', href: '/allowance-tracker' },
  { label: 'Tech & Skills', href: '/category/technology-and-digital-skills' },
] as const;

export const FOOTER_COMPANY = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Editorial Policy', href: '/editorial-policy' },
  { label: 'Advertise With Us', href: '/advertise' },
] as const;

export const FOOTER_LEGAL = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
] as const;
