import type { ImageMetadata } from 'astro';
import aishaPortrait from '../assets/aisha-alqahtani.png';
import alanoudPortrait from '../assets/alanoud-alahbabi.jpg';
import khaledPortrait from '../assets/khaled-elbassioni.jpg';
import mohamedPortrait from '../assets/mohamed-alremeithi.jpg';
import syahirulPortrait from '../assets/syahirul-faiz.jpg';

export type Person = {
  name: string;
  role: string;
  affiliation?: string;
  bio: string;
  url?: string;
  urlLabel?: string;
  linkedinUrl?: string;
  scholarUrl?: string;
  orcidUrl?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  imagePosition?: string;
};

const ku = 'Department of Computer Science, Khalifa University, Abu Dhabi, UAE';

export const people: Person[] = [
  {
    name: 'Khaled Elbassioni',
    role: 'Lab lead',
    affiliation: ku,
    bio: 'Khaled Elbassioni studies the design and analysis of algorithms, with a focus on efficient methods for large-scale continuous and combinatorial optimization. His research spans approximation algorithms, robust optimization, algorithmic game theory, operations research, and applications including power systems and machine learning.',
    url: 'https://www.ku.ac.ae/college-people/khaled-elbassioni',
    urlLabel: 'Khalifa University profile',
    scholarUrl: 'https://scholar.google.com/citations?user=LxBbwWsAAAAJ',
    orcidUrl: 'https://orcid.org/0000-0001-7021-5400',
    image: khaledPortrait,
    imageAlt: 'Portrait of Khaled Elbassioni'
  },
  {
    name: 'Abdulrahman Ahmad',
    role: 'Researcher',
    affiliation: ku,
    bio: 'Abdulrahman Ahmad is a PhD student at Khalifa University researching online risk-bounded motion planning for autonomous driving under uncertainty. The work treats a mission-wide risk budget as a hard constraint, reformulates local trajectory planning as an online optimization problem, and uses online algorithms with provable guarantees on how risk is allocated across the mission.'
  },
  {
    name: 'Mohammednour Ebdah',
    role: 'Researcher',
    affiliation: ku,
    bio: 'Mohammednour Ebdah is a PhD student in Computer Science at Khalifa University researching advanced network optimization for AI services. The research develops optimization models and algorithms for allocating communication and computing resources to AI workloads that place demanding latency and capacity requirements on the network.'
  },
  {
    name: 'Aisha AlQahtani',
    role: 'Researcher',
    affiliation: ku,
    bio: 'Aisha AlQahtani is a PhD student at Khalifa University researching agentic AI pipelines for cybersecurity. Building on prior industry experience as a Cloud Security Architect in the banking sector, she studies anomaly detection and the use of AI agents to strengthen cybersecurity operations.',
    linkedinUrl: 'https://www.linkedin.com/in/aisha-alqahtani-6986a3162',
    scholarUrl: 'https://scholar.google.com/citations?user=mT0scm8AAAAJ',
    image: aishaPortrait,
    imageAlt: 'Portrait of Aisha AlQahtani',
    imagePosition: '50% 40%'
  },
  {
    name: 'Syahirul Faiz',
    role: 'Researcher',
    affiliation: ku,
    bio: 'Syahirul Faiz is a PhD student at Khalifa University studying agentic AI for decentralized finance. His research uses deep reinforcement learning and large language model agents to optimize MEV arbitrage under blockchain constraints, with interests in multi-agent learning, adversarial and cooperative AI, and practical AI systems for decentralized markets.',
    linkedinUrl: 'https://www.linkedin.com/in/syahirulfaiz/',
    scholarUrl: 'https://scholar.google.com/citations?user=QfKvYEMAAAAJ',
    image: syahirulPortrait,
    imageAlt: 'Portrait of Syahirul Faiz',
    imagePosition: '50% 34%'
  },
  {
    name: 'Mohamed Alremeithi',
    role: 'Researcher',
    affiliation: ku,
    bio: 'Mohamed Alremeithi is a PhD student whose research focuses on agentic AI for finance and investments.',
    linkedinUrl: 'https://www.linkedin.com/in/mohamed-alremeithi',
    image: mohamedPortrait,
    imageAlt: 'Portrait of Mohamed Alremeithi',
    imagePosition: '50% 38%'
  },
  {
    name: 'Alanoud Alahbabi',
    role: 'Researcher',
    affiliation: `${ku} · Senior Associate, Abu Dhabi Investment Authority (ADIA), Abu Dhabi, UAE`,
    bio: 'Alanoud Alahbabi is a PhD student in Computer Science at Khalifa University researching risk-constrained optimization of autonomous financial-agent populations. The work develops optimization models and algorithms that keep the aggregate risk of many interacting financial agents within explicit limits while each agent pursues its own objectives.',
    linkedinUrl: 'https://www.linkedin.com/in/al-anoud-al-ahbabi-446897187/',
    image: alanoudPortrait,
    imageAlt: 'Portrait of Alanoud Alahbabi',
    imagePosition: '50% 38%'
  },
  {
    name: 'Heba Alrowahi',
    role: 'Researcher',
    affiliation: ku,
    bio: "Heba Alrowahi is a Master's student in Computational Data Science at Khalifa University researching machine learning for predictive maintenance. The project builds models that anticipate equipment degradation and failure from operational data, so that maintenance can be scheduled before breakdowns occur."
  },
  {
    name: 'Nurshahira Sharizan',
    role: 'Researcher',
    affiliation: ku,
    bio: "Nurshahira Sharizan is a Master's student in Computer Science at Khalifa University developing a validity benchmark for human-proxy financial decisions. The project tests when AI agents that stand in for people in financial decision-making reproduce the choices those people would actually make, and where the proxy breaks down."
  }
];
