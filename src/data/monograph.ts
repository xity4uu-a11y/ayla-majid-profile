export interface GovernanceMandate {
  id: string;
  period: string;
  institution: string;
  role: string;
  city: string;
  detail: string;
}

export interface BoardSeat {
  entity: string;
  sector: string;
  capacity: string;
}

export interface VerbatimStatement {
  numeral: string;
  pillar: string;
  quote: string;
  citation: string;
}

export interface ArchivePublication {
  year: string;
  outlet: string;
  title: string;
  href: string;
}

export const GLOBAL_PLATFORMS = [
  "ACCA Global",
  "World Economic Forum",
  "Dawn",
  "Arab News",
  "University of London",
  "LUMS",
  "Eisenhower Fellowships",
];

export const BOARD_GOVERNANCE: BoardSeat[] = [
  {
    entity: "ACCA Global Council",
    sector: "Global Accountancy",
    capacity: "Global President & Board Chair (First South Asian & Muslim Woman)",
  },
  {
    entity: "Mari Energies",
    sector: "Energy & Resources",
    capacity: "Independent Board Director",
  },
  {
    entity: "Siemens Pakistan",
    sector: "Industrial Technology",
    capacity: "Board Director",
  },
  {
    entity: "Abbott Laboratories Pakistan",
    sector: "Healthcare",
    capacity: "Board Director",
  },
  {
    entity: "Mobilink Microfinance Bank",
    sector: "Digital Finance",
    capacity: "Board Director",
  },
  {
    entity: "Government Holdings (GHPL)",
    sector: "Public Energy",
    capacity: "Former Chair of the Board",
  },
];

export const LEADERSHIP_RECORD: GovernanceMandate[] = [
  {
    id: "acca-president",
    period: "2024 — 2025",
    institution: "ACCA Global",
    role: "Global President & Board Chair",
    city: "London · Global",
    detail:
      "Elected in November 2024 as the first South Asian and Muslim woman to lead the Association of Chartered Certified Accountants—representing more than 250,000 members worldwide while championing sustainable finance, global reporting standards, and inclusive leadership.",
  },
  {
    id: "planetive",
    period: "Present",
    institution: "Planetive",
    role: "Founder & Chief Executive",
    city: "Middle East · Pakistan",
    detail:
      "Strategy-to-execution climate advisory and project development firm built at the convergence of climate, technology, and finance—partnering with boards and executive teams on decarbonisation, methane abatement, carbon capture, and deployable capital.",
  },
  {
    id: "wef-fellowships",
    period: "2015 — Present",
    institution: "WEF & Eisenhower Fellowships",
    role: "Young Global Leader & Global Fellow",
    city: "Geneva · Philadelphia",
    detail:
      "Honoured as a World Economic Forum Young Global Leader (2015), contributor of over 25 published essays to the WEF Agenda, member of the WEF Global Future Councils on Energy Transition, and Eisenhower Global Fellow.",
  },
  {
    id: "boards-advisory",
    period: "Two Decades",
    institution: "Corporate Boards & M&A Advisory",
    role: "Independent Director & Transaction Advisor",
    city: "Islamabad · Dubai",
    detail:
      "Over twenty years advising on energy, infrastructure, M&A, and corporate governance across listed boards including Mari Energies, Siemens Pakistan, Abbott Laboratories, and the Islamabad Stock Exchange.",
  },
  {
    id: "education",
    period: "Foundations",
    institution: "LUMS · University of London · FCCA",
    role: "MBA (Distinction) · LLB · Fellow ACCA",
    city: "Lahore · London",
    detail:
      "Graduated with distinction in her MBA from the Lahore University of Management Sciences (LUMS), earned an LLB from the University of London, and holds Fellowship of ACCA (FCCA) alongside executive education at Harvard Kennedy School and Oxford Saïd.",
  },
];

export const VERBATIM_STATEMENTS: VerbatimStatement[] = [
  {
    numeral: "I",
    pillar: "Leadership With Purpose",
    quote:
      "If my presence in this role helps even one woman envision herself at the decision-making table, then that, to me, is leadership with purpose.",
    citation: "University of London Q&A Interview, 2025",
  },
  {
    numeral: "II",
    pillar: "Sustainable Finance",
    quote:
      "The global financial landscape is evolving rapidly where sustainability is no longer a luxury rather a necessity.",
    citation: "Dawn Op-Ed by Ayla Majid, May 2025",
  },
  {
    numeral: "III",
    pillar: "Representation & Resilience",
    quote:
      "Breaking these barriers reflects the values of inclusion and diversity that ACCA embodies. Personally, it’s a testament to the power of resilience and the importance of representation.",
    citation: "Arab News Pakistan, November 2024",
  },
];

export const PRESS_AND_OPEDS: ArchivePublication[] = [
  {
    year: "2025",
    outlet: "LUMS",
    title: "Ayla Majid Becomes First South Asian and Muslim Woman to Lead ACCA",
    href: "https://lums.edu.pk/news/ayla-majid-becomes-first-south-asian-and-muslim-woman-lead-acca",
  },
  {
    year: "2025",
    outlet: "Dawn · Op-Ed",
    title: "Pakistan’s Smart Path to Long-Term Prosperity — By Ayla Majid",
    href: "https://www.dawn.com/news/1907757/pakistans-smart-path-to-long-term-prosperity",
  },
  {
    year: "2025",
    outlet: "ACCA AB Magazine",
    title: "Collaboration Key to Growth — Presidential Perspectives",
    href: "https://abmagazine.accaglobal.com/global/articles/2025/feb/acca/collaboration-key-to-growth.html",
  },
  {
    year: "2025",
    outlet: "University of London",
    title: "Alumni Feature — Leadership With Purpose and the Energy Transition",
    href: "https://stories.london.ac.uk/ayla-majid-interview/index.html",
  },
  {
    year: "2024",
    outlet: "Arab News Pakistan",
    title: "Pakistan’s Ayla Majid Becomes First South Asian and Muslim Elected ACCA President",
    href: "https://www.arabnews.pk/pakistan/pakistans-ayla-majid-becomes-first-south-asian-and-muslim-to-be-elected-acca-president-2579513",
  },
  {
    year: "2024",
    outlet: "The Express Tribune",
    title: "Ayla Majid Makes History as ACCA’s First Pakistani President",
    href: "https://tribune.com.pk/story/2509980/ayla-majid-makes-history-as-accas-first-pakistani-president",
  },
  {
    year: "Agenda",
    outlet: "World Economic Forum",
    title: "Author Archive — 25+ Essays on Energy Transition & Climate Finance",
    href: "https://www.weforum.org/people/ayla-majid/",
  },
];
