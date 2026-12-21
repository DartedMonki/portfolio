export const SITE_URL = 'https://www.dartedmonki.com';
export const GITHUB_URL = 'https://github.com/DartedMonki';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/daniafriyadi/';
export const AVATAR_PATH = '/images/afriyadi-yanuar-rahmadani.jpg';

export const PERSON_NAME = 'Afriyadi Yanuar Rahmadani';
export const DISPLAY_NAME = 'Afriyadi Y. R.';
export const PERSON_ALIASES = ['Afriyadi', 'Dani Afriyadi', 'DartedMonki', DISPLAY_NAME] as const;
export const PERSON_ROLE = 'Software Engineer';
export const PERSON_EXPERTISE = [
  'Software Engineering',
  'Frontend Development',
  'React.js',
  'Next.js',
  'Vue.js',
  'React Native',
  'Flutter',
  'Go',
  'Spring Java',
  'Laravel',
  'PostgreSQL',
  'Performance Optimization',
] as const;

export const SEO_TITLE = `${DISPLAY_NAME} - ${PERSON_ROLE}`;
export const SEO_DESCRIPTIONS = {
  en: 'Explore web and mobile projects by Afriyadi Yanuar Rahmadani, a software engineer on the ShopeePay team. See work in React, Next.js, Flutter and Go.',
  id: 'Lihat portofolio Afriyadi Yanuar Rahmadani, software engineer di tim ShopeePay. Jelajahi proyek web dan aplikasi mobile dengan React, Next.js, Flutter, dan Go.',
} as const;

export const SEO_DEFAULTS = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTIONS.en,
  author: PERSON_NAME,
  themeColor: '#556cd6',
  openGraphType: 'website',
  siteName: `${PERSON_NAME} Portfolio`,
  twitterCard: 'summary',
} as const;

export const SEO_PAGES = {
  en: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTIONS.en,
  },
  id: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTIONS.id,
  },
} as const;
