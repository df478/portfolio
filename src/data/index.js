import {
  algorithms,
  devnotes,
  oscs,
} from "../assets";

export const navLinks = [
  {
    id: "hero",
    title: { en: "Hero", es: "Inicio" },
  },
  {
    id: "portfolio",
    title: { en: "Portfolio", es: "Portafolio" },
  },
  {
    id: "stack",
    title: { en: "Stack", es: "Stack" },
  },
  {
    id: "experience",
    title: { en: "Experience", es: "Experiencia" },
  },
  {
    id: "contact",
    title: { en: "Contact", es: "Contacto" },
  },
];

const experiences = [
  {
    title: { en: "Software Developer", es: "Desarrollador de Software" },
    company_name: "TUENLACE.NET",
    date: { en: "April - December 2025", es: "Abril - Diciembre 2025" },
    details: {
      en: [
        "Built the notification <span style='color: white;'>microservice</span> and enabled inter-service communication with <span style='color: white;'>NATS</span>.",
        "Executed <span style='color: white;'>smoke, average-load, and stress tests</span> to validate reliability under different traffic conditions.",
        "Shipped production-ready backend features following <span style='color: white;'>best practices, quality standards, and clear naming conventions</span>.",
        "Worked with <span style='color: white;'>NestJS, Express.js, Node.js, Docker, GitLab, Socket.io, NATS, k6, PostgreSQL, and MongoDB</span>."
      ],
      es: [
        "Construí el <span style='color: white;'>microservicio</span> de notificaciones y habilité la comunicación entre servicios con <span style='color: white;'>NATS</span>.",
        "Ejecuté pruebas de <span style='color: white;'>smoke, carga promedio y estrés</span> para validar la confiabilidad en distintos escenarios.",
        "Entregué funcionalidades backend listas para producción siguiendo <span style='color: white;'>buenas prácticas, estándares de calidad y convenciones de nombres claras</span>.",
        "Trabajé con <span style='color: white;'>NestJS, Express.js, Node.js, Docker, GitLab, Socket.io, NATS, k6, PostgreSQL y MongoDB</span>."
      ],
    },
  },
  {
    title: { en: "Bachelor of Computer Science", es: "Licenciatura en Ciencias de la Computación" },
    company_name: "Universidad Mayor de San Andres (UMSA)",
    date: { en: "2021 - 2025", es: "2021 - 2025" },
    details: {
      en: [
        "Built a strong foundation in <span style='color: white;'>data structures, algorithms, operating systems, networks, mathematics, statistics, and logic</span>.",
        "Applied that foundation in <span style='color: white;'>software engineering, artificial intelligence, web development, and project delivery</span>."
      ],
      es: [
        "Construí una base sólida en <span style='color: white;'>estructuras de datos, algoritmos, sistemas operativos, redes, matemáticas, estadística y lógica</span>.",
        "Apliqué esa base en <span style='color: white;'>ingeniería de software, inteligencia artificial, desarrollo web y entrega de proyectos</span>."
      ],
    },
  },
  {
    title: { en: "Microsoft Azure AI Engineer Associate", es: "Microsoft Azure AI Engineer Associate" },
    company_name: "Microsoft",
    date: { en: "2025", es: "2025" },
    details: {
      en: [
        "Earned a <span style='color: white;'>certification</span> focused on designing, implementing, and optimizing <span style='color: white;'>AI solutions on Microsoft Azure</span>.",
        "Applied those skills in a real build that earned <span style='color: white;'>2nd place at the Microsoft Innovation Challenge in November 2025</span>.",
        "Comfortable working with <span style='color: white;'>Azure OpenAI, AI Search, Service Bus, Key Vault, and Blob Storage</span> in practical product contexts."
      ],
      es: [
        "Obtuve una <span style='color: white;'>certificación</span> enfocada en diseñar, implementar y optimizar <span style='color: white;'>soluciones de IA en Microsoft Azure</span>.",
        "Apliqué esas habilidades en un proyecto real que logró el <span style='color: white;'>segundo lugar en el Microsoft Innovation Challenge en noviembre de 2025</span>.",
        "Tengo experiencia práctica con <span style='color: white;'>Azure OpenAI, AI Search, Service Bus, Key Vault y Blob Storage</span>."
      ],
    },
  },
];

const portfolio = [
  {
    name: "Multi-Agent Service Desk for Education",
    summary: {
      en: "Autonomous service desk for universities that resolves repetitive tickets instantly and escalates complex cases to humans with full traceability.",
      es: "Mesa de ayuda autónoma para universidades que resuelve tickets repetitivos al instante y escala los casos complejos a humanos con trazabilidad completa."
    },
    description: {
      en: "Built as an AI-first support platform for education teams, this project combines multi-agent orchestration, RAG knowledge grounding, and secure runbook automation so repetitive requests can be solved fast without losing visibility.",
      es: "Construido como una plataforma de soporte orientada a IA para equipos educativos, este proyecto combina orquestación multiagente, RAG y automatización segura de runbooks para resolver solicitudes repetitivas con rapidez sin perder visibilidad."
    },
    achievement: {
      en: "2nd place, Microsoft Innovation Challenge - November 2025",
      es: "2do lugar, Microsoft Innovation Challenge - Noviembre 2025"
    },
    stack: ["FastAPI", "React", "Azure OpenAI", "AI Search", "Service Bus", "Key Vault", "Blob Storage"],
    liveUrl: "https://v0-uni-flow-assist-website.vercel.app/",
    repoUrl: "https://github.com/df478/Opticloud2",
    videoUrl: "https://www.youtube.com/watch?v=6nSfAGvXe2A",
    image: oscs,
  },
  {
    name: "Green-Earth-Lab",
    summary: {
      en: "Virtual classroom experience created for NASA Space Apps Challenge 2024 to promote climate action through accessible learning.",
      es: "Experiencia de aula virtual creada para la NASA Space Apps Challenge 2024 con el fin de promover la acción climática mediante aprendizaje accesible."
    },
    description: {
      en: "Collaborated in a hackathon team to turn climate education into an interactive web experience. The product focused on making SDG 13 easier to understand and more engaging for students through a clean frontend and clear storytelling.",
      es: "Colaboré en un equipo de hackathon para convertir la educación climática en una experiencia web interactiva. El producto se enfocó en hacer el ODS 13 más claro y atractivo para estudiantes mediante un frontend limpio y una narrativa clara."
    },
    achievement: {
      en: "NASA Space Apps Challenge 2024",
      es: "NASA Space Apps Challenge 2024"
    },
    stack: ["Vite", "React", "JavaScript", "Tailwind CSS", "Git", "Netlify"],
    liveUrl: "https://green-earth-lab.netlify.app/",
    repoUrl: "https://github.com/Eufanzky/green-earth-lab",
    videoUrl: null,
    image: devnotes,
  },
  {
    name: "Artiisninc",
    summary: {
      en: "E-commerce platform connecting users with handmade products from local communities.",
      es: "Plataforma e-commerce que conecta usuarios con productos hechos a mano por comunidades locales."
    },
    description: {
      en: "Designed and developed a marketplace focused on discovery, trust, and a smoother shopping experience for artisanal products. The work centered on building a polished storefront and a practical full-stack flow.",
      es: "Diseñé y desarrollé un marketplace enfocado en descubrimiento, confianza y una experiencia de compra más fluida para productos artesanales. El trabajo se centró en construir una tienda cuidada y un flujo full-stack práctico."
    },
    achievement: {
      en: "Full-stack commerce experience",
      es: "Experiencia full-stack de comercio"
    },
    stack: ["Next.js", "React", "Express.js", "Node.js", "GitHub", "Vercel", "Railway"],
    liveUrl: "https://artiisninc.vercel.app/",
    repoUrl: "https://github.com/df478/Proyecto_E-Commerce_281",
    videoUrl: null,
    image: algorithms,
  },
];

const profile = {
  title: "Software Developer and AI Builder",
  location: "La Paz, Bolivia",
  languages: {
    en: ["Spanish (Native)", "English (B2)"],
    es: ["Español (Nativo)", "Inglés (B2)"],
  },
};

const contactLinks = [
  {
    label: { en: "Email", es: "Correo" },
    value: { en: "eledavid88@gmail.com", es: "eledavid88@gmail.com" },
    href: "mailto:eledavid88@gmail.com",
    note: {
      en: "Best for opportunities and project inquiries",
      es: "Ideal para oportunidades y consultas sobre proyectos",
    },
  },
  {
    label: { en: "GitHub", es: "GitHub" },
    value: { en: "github.com/df478", es: "github.com/df478" },
    href: "https://github.com/df478",
    note: {
      en: "Code, experiments, and project repositories",
      es: "Código, experimentos y repositorios de proyectos",
    },
  },
  {
    label: { en: "LinkedIn", es: "LinkedIn" },
    value: { en: "linkedin.com/in/eleazar-condori", es: "linkedin.com/in/eleazar-condori" },
    href: "https://www.linkedin.com/in/eleazar-condori/",
    note: {
      en: "Professional background and networking",
      es: "Trayectoria profesional y networking",
    },
  },
  {
    label: { en: "Resume", es: "CV" },
    value: { en: "Download CV", es: "Descargar CV" },
    href: "/Eleazar-Condori-CV.pdf",
    note: {
      en: "Full experience, education, and certifications",
      es: "Experiencia, educación y certificaciones completas",
    },
  },
];

const languages = [
  {
    name: { en: "Spanish", es: "Español" },
    level: { en: "Native", es: "Nativo" },
  },
  {
    name: { en: "English", es: "Inglés" },
    level: { en: "B2", es: "B2" },
  },
];

const techCategories = [
  {
    title: { en: "Programming Languages", es: "Lenguajes de Programación" },
    items: ["Python", "JavaScript", "TypeScript", "Java", "C#", "HTML5", "CSS3"],
  },
  {
    title: { en: "Frontend", es: "Frontend" },
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: { en: "Backend", es: "Backend" },
    items: ["Node.js", "Express.js", "NestJS", "FastAPI", "Flask", "Spring Boot"],
  },
  {
    title: { en: "Databases and Cloud", es: "Bases de Datos y Cloud" },
    items: ["PostgreSQL", "MongoDB", "MySQL", "Azure", "Vercel", "Railway", "Netlify"],
  },
  {
    title: { en: "Dev Tools", es: "Herramientas de Desarrollo" },
    items: ["Git", "GitHub", "GitLab", "Docker", "Postman", "NATS", "Socket.io", "k6"],
  },
  {
    title: { en: "AI and Data", es: "IA y Datos" },
    items: ["Azure OpenAI", "AI Search", "Service Bus", "Key Vault", "Blob Storage", "Scikit-learn", "Pandas", "OpenCV"],
  },
];

export { contactLinks, experiences, languages, portfolio, profile, techCategories };
