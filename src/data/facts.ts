/**
 * Single source of truth for facts about Gavin.
 * The Professionals page, /llms.txt, and the JSON-LD schemas all read from
 * here so they cannot drift. Settled by Gavin, Dec 2026.
 */

export const FACTS = {
  name: 'Gavin Doyle',
  age: 28,
  location: 'Dublin, Ireland',
  email: 'doyle.d.gavin@gmail.com',
  site: 'https://gavindoyle.ie',

  /** The one agreed reach claim. Never write "2,000+ students" again. */
  examinaiteReach: 'thousands of students across 90% of Irish secondary schools',

  oneLiner:
    'Irish educator-turned-founder. 7 years teaching PE and Maths, first line of code June 2024, three AI Awards by November 2026.',

  roles: [
    {
      title: 'Founder & CEO, Examinaite',
      from: '2025',
      detail:
        'AI exam preparation for the Leaving Cert and Junior Cycle: a student photographs a handwritten answer and Examinaite marks it against the official marking scheme in under 30 seconds. Launched September 2025; top 10 in the Apple App Store education chart on launch day; backed by Enterprise Ireland.',
    },
    {
      title: 'Chief Marketing Officer, Annora',
      from: '2026',
      detail:
        'Annora builds an AI layer on top of the business software machinery and equipment manufacturers already use, helping them quote, price and sell. Built a self-improving social media system that reviews every post, measures performance, and adjusts the next ones.',
    },
    {
      title: 'Maths & PE Teacher',
      from: '2017-2024',
      detail:
        "7 years teaching PE and Mathematics across some of Ireland's highest-achieving and lowest-achieving secondary schools.",
    },
    {
      title: 'Freelance Web Developer',
      from: '2024',
      detail:
        'Client sites built end-to-end with React, Next.js and Tailwind: Dronan Weddings, Byrony Gray Art and more. 95+ Lighthouse scores.',
    },
    {
      title: 'AI CPD Trainer',
      from: '2025',
      detail:
        'GPTZero Ambassador, certified to train teachers on AI in the classroom. Delivers AI CPD workshops for teachers and school leaders. Mentor on the Patch programme for young founders.',
    },
  ],

  awards: [
    'AI Awards 2026 - Best Application of AI in the Public Sector (Examinaite), against finalists including the HSE',
    'AI Awards 2026 - Best Application of AI to Achieve Social Good (Examinaite)',
    'AI Awards 2026 - Best Application of AI in a Startup (Annora)',
  ],

  competitions: [
    'The Pitch UK Finalist - top 8 from over 1,000 applications, pitched at Amazon HQ London',
    "National AI Challenge Finalist - Ireland's largest hackathon, presented GlorAI",
    'Enterprise Ireland New Frontiers Phase 2',
    'National Startup Awards - nominee with Examinaite',
  ],

  press: [
    {
      outlet: 'Irish Times',
      title: 'Teacher quit job to build personalised AI revision platform for Leaving Cert',
      url: 'https://www.irishtimes.com/business/innovation/2024/12/04/teacher-quit-job-to-build-personalised-ai-revision-platform-for-leaving-cert/',
      date: '2024-12-04',
    },
    {
      outlet: 'Irish Independent',
      title: 'Meet the teacher-tech duo using AI as an alternative to grinds for Leaving Cert students',
      url: 'https://m.independent.ie/irish-news/education/meet-the-teacher-tech-duo-using-ai-as-an-alternative-to-grinds-for-leaving-cert-students/a377696583.html',
      date: '2026-01-27',
    },
  ],

  speaking: [
    "Keynote, National Education Show: 'The Future of Education: It's Weirder Than You Think!'",
    'AI Awards podcast (#AIAwardsIRL)',
    'Cybersecurity and EdTech podcast appearance',
    'DCU Open Day speaker',
  ],

  education: [
    'MSc Strength & Conditioning, Ulster University (basketball scholarship)',
    'BSc Physical Education with Mathematics, Dublin City University (sports scholarship)',
    'Self-taught full-stack developer (first line of code: June 2024)',
  ],

  projects: [
    { name: 'Examinaite', url: 'https://examinaite.ie', detail: 'AI exam preparation platform' },
    { name: 'GlorAI', url: 'https://gaeilgeoir.ai', detail: "Ireland's first Irish-language AI voice companion" },
    { name: 'The Kneecapp', url: 'https://thekneecapp.ie', detail: 'Bilingual Kneecap lyrics translator for learning Irish' },
    { name: 'Dronan Weddings', url: 'https://dronanweddings.ie', detail: 'Client build: wedding videography portfolio' },
  ],

  stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Python', 'PostgreSQL', 'OpenAI APIs', 'Vercel'],

  basketball:
    'Six years of semi-professional basketball. National League and National Cup winner. DCU and Ulster University scholarships.',

  links: {
    linkedin: 'https://www.linkedin.com/in/doyle-gavin',
    github: 'https://github.com/doylegavin',
    instagram: 'https://instagram.com/gavinthecraic',
    buyMeACoffee: 'https://buymeacoffee.com/gavinthecraic',
  },
} as const;

/** Shared bio line built from the agreed facts. */
export const BIO_DESCRIPTION = `Irish educator-turned-founder and software developer. After 7 years teaching PE and Mathematics, founded Examinaite, an AI-powered exam preparation platform used by ${FACTS.examinaiteReach}. Winner of three AI Awards 2026. Chief Marketing Officer at Annora.`;
