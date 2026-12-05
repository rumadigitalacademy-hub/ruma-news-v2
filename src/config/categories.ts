export interface Category {
  slug: string;
  name: string;
  short: string;
  description: string;
}

// In Stage 3 categories move to the Supabase database and can be added from the admin dashboard.
export const CATEGORIES: Category[] = [
  {
    slug: 'northern-nigeria-news',
    name: 'Northern Nigeria News',
    short: 'Northern News',
    description:
      'News and developments from the states and communities of Northern Nigeria, reported with a focus on what matters to residents.',
  },
  {
    slug: 'nigeria-general-news',
    name: 'Nigeria General News',
    short: 'Nigeria News',
    description: 'National news and public-interest reporting from across Nigeria.',
  },
  {
    slug: 'education',
    name: 'Education',
    short: 'Education',
    description:
      'Updates and guidance for students, parents, teachers and institutions, from primary schools to universities.',
  },
  {
    slug: 'scholarships',
    name: 'Scholarships',
    short: 'Scholarships',
    description:
      'Verified scholarship and fellowship opportunities, with guidance on eligibility, deadlines and how to avoid scams.',
  },
  {
    slug: 'jobs-and-recruitment',
    name: 'Jobs and Recruitment',
    short: 'Jobs',
    description:
      'Employment and recruitment information, plus practical advice for job seekers and graduates.',
  },
  {
    slug: 'business-grants-and-opportunities',
    name: 'Business Grants and Opportunities',
    short: 'Business Grants',
    description:
      'Grants, funding programmes and business opportunities for entrepreneurs and small business owners.',
  },
  {
    slug: 'civil-servants-welfare-and-allowances',
    name: "Civil Servants' Welfare and Allowances",
    short: 'Civil Servants',
    description:
      'Salaries, allowances, welfare packages and employment policies for Nigerian government workers, with clear verification labels.',
  },
  {
    slug: 'government-circulars-and-policies',
    name: 'Government Circulars and Policies',
    short: 'Circulars',
    description: 'Official circulars, policies and implementation guidelines explained in plain language.',
  },
  {
    slug: 'technology-and-digital-skills',
    name: 'Technology and Digital Skills',
    short: 'Tech & Skills',
    description: 'Technology news and practical digital skills for work, study and business.',
  },
  {
    slug: 'entrepreneurship',
    name: 'Entrepreneurship',
    short: 'Entrepreneurship',
    description: 'Practical ideas, lessons and guidance for people starting and growing businesses.',
  },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
