export interface NavItem {
  id: string;
  label: string;
}

export interface Outcome {
  figure: string;
  title: string;
  text: string;
}

export interface TextLink {
  /** The exact words in a paragraph that become the link. */
  phrase: string;
  href: string;
}

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const content = {
  name: 'Vince Biró',
  role: 'Software engineer and engineering leader',
  location: 'Copenhagen',
  nav: {
    label: 'On this page',
    skip: 'Skip to content',
    items: [
      { id: 'intro', label: 'Intro' },
      { id: 'work', label: 'Work' },
      { id: 'background', label: 'Background' },
      { id: 'focus', label: 'Focus' },
      { id: 'outside', label: 'Outside work' },
      { id: 'contact', label: 'Contact' },
    ] satisfies NavItem[],
  },
  a11y: {
    darkMode: 'Switch to dark mode',
    lightMode: 'Switch to light mode',
    portrait: 'Portrait of Vince Biró',
    anchor: 'Link to section',
  },
  intro: {
    paragraphs: [
      'Hi, I’m Vince. I’m a software engineer who leads engineering teams. I work on large data and product platforms, where the hard parts are scale, data quality and cost.',
      'I lead by writing decisions down, handing over ownership early, and staying close to the code. I like systems that keep working as they grow, and teams that can run them without me.',
    ],
  },
  outcomes: {
    title: 'Work',
    lead: 'Things I’ve built with my teams, and the scale they run at.',
    items: [
      {
        figure: '0 → 1',
        title: 'A data platform, and the team that runs it',
        text: 'I started the data engineering function, hired the engineers and set the direction. Every pipeline now runs on the platform, and other teams use it without needing us.',
      },
      {
        figure: '~1B',
        title: 'Product updates a day',
        text: 'Price and stock changes across a catalogue of billions of products. I led the team that kept it fast through a tenfold rise in traffic.',
      },
      {
        figure: '10M+',
        title: 'Web pages scraped a day',
        text: 'On a scraping platform my team rebuilt from scratch. It costs a quarter less to run and fails less often.',
      },
      {
        figure: '−90%',
        title: 'Cost of vector search',
        text: 'I moved product search to a new setup. It answers millions of searches a day in about 200 ms on average, at a tenth of the old cost.',
      },
      {
        figure: '50k',
        title: 'API requests a second at peak',
        text: 'The peak traffic I build for, spread over dozens of autoscaled microservices on Kubernetes.',
      },
      {
        figure: 'GDPR',
        title: 'Privacy',
        text: 'Anonymisation and deletion of personal data, built into every part of the platform.',
      },
    ] satisfies Outcome[],
    note: 'I led the teams that built this. My part was choosing what to take on, making the trade-offs and finding the budget.',
  },
  focus: {
    title: 'Focus',
    lead: 'The problems I like working on.',
    items: [
      'Scale. I like having a system ready before the traffic arrives: capacity planned, load tested, runbooks written.',
      'Data people can trust. Every dataset easy to find and owned by someone, every metric defined once.',
      'Cost. I want to know what each system costs to run, and then bring it down.',
    ],
  },
  background: {
    title: 'Background',
    paragraphs: [
      'I’m from Hungary. I studied computer engineering at BME in Budapest and worked throughout: an internship at Telekom, freelance web development, project management on projects for the National Bank of Hungary, and full-stack development at Zoosh, where I first mentored other engineers.',
      'I then moved to Copenhagen and did a master’s in computer science at DTU, on the computer security line. My thesis, on secure and decentralised firmware updates for IoT devices, was published at IEEE Blockchain 2023. Alongside my studies I spent two years at Wiredelta, building e-commerce systems for Danish clients.',
      'Since then I’ve been at GoWish. I joined as a senior software engineer, became technical lead of the e-commerce platform team, and founded the data engineering function. Today I lead both as Head of Data & Product Platforms.',
    ],
    links: [
      {
        phrase: 'IEEE Blockchain 2023',
        href: 'https://doi.org/10.1109/Blockchain60715.2023.00046',
      },
    ] satisfies TextLink[],
    photo: {
      src: '/photos/coast.jpg',
      alt: 'Vince leaning on a wooden railing in front of white chalk cliffs above a pale green sea',
      width: 750,
      height: 1000,
    } satisfies Photo,
  },
  outside: {
    title: 'Outside work',
    paragraphs: [
      'I hike a lot, mostly in the Alps and the Norwegian fjords. I photograph the northern lights and build models to predict when they’ll show up.',
      'The gym is a big part of my week, and I’m a little obsessed with my VO₂ max, so I run and cycle too.',
      'To wind down I play chess, both blitz and classical, the New York Times games and Counter-Strike. I also watch LaLiga.',
    ],
    photo: {
      src: '/photos/ridge.jpg',
      alt: 'Vince in a rain shell and beanie on a snow-dusted mountain ridge, with jagged peaks behind',
      width: 800,
      height: 1000,
    } satisfies Photo,
  },
  contact: {
    title: 'Contact',
    text: 'If you want to talk about any of this, email is the best way to reach me.',
  },
  footer: {
    note: 'No cookies. Visits are logged.',
  },
};
