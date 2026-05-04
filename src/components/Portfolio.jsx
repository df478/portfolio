import { motion, useAnimation } from "framer-motion";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";

import { portfolio } from "../data";
import { useLanguage } from "../context/LanguageContext";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import TechBadge from "./TechBadge";

const GitHubIcon = () => (
  <svg viewBox='0 0 24 24' aria-hidden='true' className='h-5 w-5 fill-current'>
    <path d='M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.52.1.71-.22.71-.5v-1.93c-2.9.63-3.5-1.23-3.5-1.23-.48-1.2-1.16-1.52-1.16-1.52-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.93 1.6 2.44 1.14 3.03.87.1-.68.37-1.14.67-1.4-2.31-.27-4.74-1.15-4.74-5.13 0-1.13.4-2.05 1.07-2.78-.11-.26-.46-1.35.1-2.8 0 0 .87-.28 2.86 1.06a9.78 9.78 0 0 1 5.2 0c1.98-1.34 2.85-1.06 2.85-1.06.57 1.45.22 2.54.11 2.8.67.73 1.07 1.65 1.07 2.78 0 4-2.44 4.85-4.77 5.12.38.33.72.97.72 1.95v2.89c0 .28.18.6.72.5A10.5 10.5 0 0 0 12 1.5Z' />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg viewBox='0 0 24 24' aria-hidden='true' className='h-5 w-5 fill-none stroke-current stroke-2'>
    <path d='M14 5h5v5' />
    <path d='M10 14 19 5' />
    <path d='M19 13v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4' />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox='0 0 24 24' aria-hidden='true' className='h-5 w-5 fill-current'>
    <path d='M21.58 7.19a2.98 2.98 0 0 0-2.1-2.11C17.63 4.5 12 4.5 12 4.5s-5.63 0-7.48.58a2.98 2.98 0 0 0-2.1 2.11A31.2 31.2 0 0 0 1.83 12c0 1.62.2 3.23.59 4.81a2.98 2.98 0 0 0 2.1 2.11C6.37 19.5 12 19.5 12 19.5s5.63 0 7.48-.58a2.98 2.98 0 0 0 2.1-2.11c.39-1.58.59-3.19.59-4.81 0-1.62-.2-3.23-.59-4.81ZM10.2 15.02V8.98L15.5 12l-5.3 3.02Z' />
  </svg>
);

const ProjectLink = ({ href, label, icon, disabled = false, tone = "default", disabledTitle }) => {
  const baseClassName =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300";
  const toneClassName =
    tone === "accent"
      ? "border-quaternary/50 bg-quaternary/10 text-white hover:border-quaternary hover:bg-quaternary/20"
      : tone === "danger"
        ? "border-red-500/40 bg-red-500/10 text-white hover:border-red-400 hover:bg-red-500/20"
        : "border-white/15 bg-white/5 text-secondary hover:border-white/30 hover:bg-white/10 hover:text-white";

  if (disabled) {
    return (
      <span
        className={`${baseClassName} border-white/10 bg-white/5 text-slate-500`}
        title={disabledTitle}
      >
        {icon}
        {label}
      </span>
    );
  }

  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer'
      className={`${baseClassName} ${toneClassName}`}
    >
      {icon}
      {label}
    </a>
  );
};

const ProjectCard = ({
  index,
  name,
  summary,
  description,
  achievement,
  stack,
  liveUrl,
  repoUrl,
  videoUrl,
  image,
  language,
  labels,
}) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start("show");
    }
  }, [controls, inView]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={fadeIn("up", "spring", 0, 0.75)}
      className='w-full mt-[-2px] flex flex-col gap-5'
    >
      <div className='relative w-full'>
        <img
          src={image}
          alt={language === "en" ? `${name} project` : `Proyecto ${name}`}
          loading={index === 0 ? "eager" : "lazy"}
          decoding='async'
          className='w-full h-auto object-cover md:rounded-3xl'
        />
      </div>

      <div className='w-full px-6 md:px-12 lg:px-16 pb-4 md:pb-8 flex flex-col justify-center text-left'>
        <h3 className='text-white font-medium text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl lg:text-5xl leading-tight'>{name}</h3>
        <p className='mt-3 text-quaternary text-xs sm:text-sm md:text-base lg:text-lg font-semibold'>{achievement[language]}</p>
        <p className='mt-4 text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed'>{summary[language]}</p>
        <p className='mt-4 text-secondary text-sm sm:text-xs md:text-sm lg:text-md xl:text-lg 2xl:text-xl'>{description[language]}</p>
        <div className='mt-6 flex flex-wrap gap-2 justify-start'>
          {stack.map((item) => (
            <TechBadge key={item} name={item} compact />
          ))}
        </div>
        <div className='mt-6 flex flex-wrap gap-3 justify-start'>
          {liveUrl && (
            <ProjectLink
              href={liveUrl}
              label={labels.liveDemo}
              icon={<ExternalLinkIcon />}
              tone='accent'
            />
          )}
          {repoUrl && (
            <ProjectLink
              href={repoUrl}
              label={labels.repository}
              icon={<GitHubIcon />}
            />
          )}
          {videoUrl !== null && (
            <ProjectLink
              href={videoUrl || undefined}
              label={labels.youtube}
              icon={<YouTubeIcon />}
              tone='danger'
              disabled={!videoUrl}
              disabledTitle={labels.addLink}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const { language } = useLanguage();
  const labels = {
    title: language === "en" ? "Portfolio" : "Portafolio",
    liveDemo: language === "en" ? "Live Demo" : "Demo",
    repository: language === "en" ? "Repository" : "Repositorio",
    youtube: "YouTube",
    addLink: language === "en" ? "Add your link in src/data/index.js" : "Agrega tu enlace en src/data/index.js",
  };

  return (
    <div className='text-center md:text-left md:px-20 lg:px-40'>
      <motion.div variants={textVariant()}>
        <h2 className={`${styles.sectionText}`}>{labels.title}</h2>
      </motion.div>

      <div className='mt-10 md:mt-20 flex flex-col gap-10 md:gap-20'>
        {portfolio.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} language={language} labels={labels} {...project} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Portfolio, "portfolio");
