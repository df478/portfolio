import {
  algorithms,
  devnotes,
  oscs,
} from "../assets";

export const navLinks = [
  {
    id: "hero",
    title: "Hero",
  },
  {
    id: "portfolio",
    title: "Portfolio",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const experiences = [
  {
    title: "Software Development Intern",
    company_name: "TUENLACE.NET",
    date: "April – June 2025",
    details: [
      "Implemented the notification <span style='color: white;'>microservice</span> and enabled inter-service communication via <span style='color: white;'>NATS</span>.",
      "Performed <span style='color: white;'>load testing</span>: smoke tests, <span style='color: white;'>average load tests</span>, and stress tests.",
      "Implemented <span style='color: white;'>quality software</span> following <span style='color: white;'>best practices</span>, quality standards, and naming conventions.",
      "Technologies: <span style='color: white;'>NestJS</span>, Express.js, Node.js, Docker, GitLab, <span style='color: white;'>Socket.io</span>, <span style='color: white;'>NATS</span>, apidog, Trello, k6, PostgreSQL, MongoDB."
    ],
  },
   {
    title: "Computer Science",
    company_name: "UMSA",
    date: "2021 - 2025",
    details: [
      "Studied core <span style='color: white;'>computer science </span>concepts such as data structures, algorithms, operating systems, <span style='color: white;'>software development</span>, mathematics, statistics, logic, networks, <span style='color: white;'>artificial intelligence</span> and project management."
    ],
  },
  {
    title: "Microsoft Azure AI Engineer Associate ",
    company_name: "Microsoft & Codigo Facilito",
    date: "2025",
    details: [
      "<span style='color: white;'>Certification</span> validating skills in designing, implementing, and optimizing <span style='color: white;'>AI solutions</span> on <span style='color: white;'>Microsoft Azure.</span>",
      "<span style='color: white;'>2nd place</span> Microsoft Innovation Challenge November 2025",
      "<span style='color: white;'>Collaborated with a team</span> to design and implement our minimun viable product during the hackaton.",
    ],
  },
];

const portfolio = [
  {
    name: "Multi-Agent Service Desk for Education",
    description:
      `2nd place Microsoft Innovation Challenge November 2025. Large educational institutions struggle with repetitive service desk requests—password resets, course enrollment inquiries, transcript requests, and more. This solution intelligently resolves routine cases while escalating only the complex ones to human staff.`,
    image: oscs,
  },
  {
    name: "Green-Earth-Lab",
    description:
      "Nasa Space Apps Challenge - Hackaton 2024 - Virtual Classroom oriented to the 13th sdg. SDG 13, Climate Action, urges urgent action to combat climate change and its impacts. It focuses on reducing greenhouse gas emissions, enhancing resilience, and supporting climate adaptation efforts globally.",
    image: devnotes,
  },
  {
    name: "Artiisninc",
    description:
      "Artiisninc is an eCommerce platform offering handmade products from local communities. We support artisans by providing a marketplace for unique, high-quality goods that celebrate culture and craftsmanship.",
    image: algorithms,
  },
];

export { experiences, portfolio };

