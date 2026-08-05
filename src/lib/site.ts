export const siteConfig = {
  name: "MD Habibur Rahman",
  shortName: "Habib",
  alternateName: ["Habib", "Habib Gamlish", "MD Habibur Rahman Habib"],
  title: "MD Habibur Rahman | Founder of Gamlish",
  description:
    "Founder and Full-Stack Developer of Gamlish, Bangladesh's first gamified English learning platform. CSE undergraduate, educator, and BYLC BBLT graduate based in Sylhet.",
  url: "https://habib.gamlish.com",
  email: "habib.gamlish@gmail.com",
  location: "Sylhet, Bangladesh",
  locale: "en_US",
  links: {
    gamlish: "https://gamlish.com",
    linkedin: "https://www.linkedin.com/in/habib-gamlish/",
    github: "https://github.com/hrhabib07",
    resume:
      "https://docs.google.com/document/d/1FvqDAnKMKYjZ_PT0kCp8yNTHuTb7v0d6-oDGHn_JjgA/edit?usp=sharing",
  },
} as const;

/** Canonical facts for SEO, JSON-LD, llms.txt, and AI crawlers. */
export const profileKnowledge = {
  fullName: "MD Habibur Rahman",
  preferredName: "Habib",
  brandHandle: "habib.gamlish",
  roles: [
    "Founder and Technical Lead of Gamlish",
    "Full-Stack Developer",
    "English Language Instructor",
    "BYLC BBLT Graduate",
  ],
  summary:
    "Computer Science undergraduate, entrepreneur, and educator building Gamlish, a gamified English learning platform for Bangladeshi learners. Combines full-stack development, English instruction, and community leadership.",
  vision:
    "To build technology that makes high-quality, practical English education engaging, affordable, and accessible for every learner in Bangladesh.",
  skills: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Full-stack web development",
    "Product design",
    "Curriculum design",
    "EdTech",
    "Community leadership",
  ],
  credentials: [
    "IELTS Certified CEFR C1 Advanced English",
    "BYLC BBLT Graduate (11 July 2026)",
    "B.Sc. in Computer Science and Engineering, Metropolitan University (expected May 2028)",
  ],
  experience: [
    {
      title: "Founder and Full-Stack Developer",
      organization: "Gamlish",
      location: "Sylhet, Bangladesh",
      start: "2026-01",
      end: "present",
      highlights: [
        "Founded Bangladesh's first gamified English learning platform",
        "Built the web app with Next.js, TypeScript, and Tailwind CSS",
        "Designed a 4-week learning journey across 21 interactive missions",
        "Reached 40+ paid users before launch and 100+ users after 1 August 2026 launch",
      ],
    },
    {
      title: "English Language Instructor",
      organization: "Independent mentorship and small batches",
      location: "Sylhet, Bangladesh",
      start: "2022-12",
      end: "present",
      highlights: [
        "Practical communication-focused lessons for Bengali speakers",
        "Curriculum insights later used in Gamlish",
      ],
    },
    {
      title: "Project Contributor and Leader",
      organization: "Save Flowers (BYLC Initiative)",
      location: "Bangladesh",
      start: "2026-06-24",
      end: "2026-07-09",
      highlights: [
        "Co-led a 10-person team",
        "Reached 250+ people in two weeks",
        "50+ fieldwork hours and 30+ direct youth and parent conversations",
      ],
    },
  ],
  education: {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "Metropolitan University",
    location: "Sylhet, Bangladesh",
    expectedGraduation: "2028-05",
  },
  gamlish: {
    name: "Gamlish",
    url: "https://gamlish.com",
    tagline: "Bangladesh's first gamified English learning platform",
    launched: "2026-08-01",
    users: "100+",
    paidBeforeLaunch: "40+",
    missions: 21,
    journeyWeeks: 4,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
} as const;

/** One curated image per landing section. Extra assets stay for the case study. */
export const landingImages = {
  hero: "https://res.cloudinary.com/daqvhd097/image/upload/v1785957892/ChatGPT_Image_Aug_5_2026_07_17_12_PM_e6usvt.png",
  work: "https://res.cloudinary.com/daqvhd097/image/upload/v1785957891/Screenshot_2026-08-06_011422_bw2cj1.png",
  leadership:
    "https://res.cloudinary.com/daqvhd097/image/upload/v1783599881/event1_g6mq5b.jpg",
  path: "https://res.cloudinary.com/daqvhd097/image/upload/v1785957596/DSC09961_z7gve8.jpg",
  contact:
    "https://res.cloudinary.com/daqvhd097/image/upload/v1765465113/habib_profile_ln7pxq.png",
} as const;

export const assets = {
  logo: "https://res.cloudinary.com/daqvhd097/image/upload/v1772646945/gamlish_logo-no-bg_rr1d5e.png",
  profile: landingImages.contact,
  bylcGraduation: landingImages.path,
  saveFlowers: [
    landingImages.leadership,
    "https://res.cloudinary.com/daqvhd097/image/upload/v1785957593/1785956382695_ldssf8.jpg",
    "https://res.cloudinary.com/daqvhd097/image/upload/v1785957590/1785956382665_ojdkxi.jpg",
    "https://res.cloudinary.com/daqvhd097/image/upload/v1785957590/1785956382659_n5qco5.jpg",
  ],
  gamlish: {
    cover: landingImages.hero,
    screens: [
      landingImages.work,
      "https://res.cloudinary.com/daqvhd097/image/upload/v1785957890/Screenshot_2026-08-06_011153_xeu1kc.png",
      "https://res.cloudinary.com/daqvhd097/image/upload/v1785957890/Screenshot_2026-08-06_011319_gdojpw.png",
      "https://res.cloudinary.com/daqvhd097/image/upload/v1785957890/founder_s_wall_n5roml.png",
    ],
  },
} as const;

export const gamlishSlides = [
  {
    src: assets.gamlish.cover,
    label: "Cover",
    caption: "gamlish.com",
  },
  {
    src: assets.gamlish.screens[0],
    label: "Leaderboard",
    caption: "gamlish.com/leaderboard",
  },
  {
    src: assets.gamlish.screens[1],
    label: "Missions",
    caption: "gamlish.com",
  },
  {
    src: assets.gamlish.screens[2],
    label: "Learning",
    caption: "gamlish.com",
  },
  {
    src: assets.gamlish.screens[3],
    label: "Founder wall",
    caption: "gamlish.com",
  },
] as const;

export const proofPoints = [
  "Founder, Gamlish",
  "IELTS CEFR C1",
  "BYLC BBLT Graduate",
  "CSE, Metropolitan University",
] as const;

export const gamlishStats = [
  { label: "Users", value: "100+" },
  { label: "Paid before launch", value: "40+" },
  { label: "Missions", value: "21" },
  { label: "Journey", value: "4 weeks" },
] as const;
