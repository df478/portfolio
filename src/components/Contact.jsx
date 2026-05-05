import { motion, useAnimation } from "framer-motion";
import React, { useEffect } from "react";

import { contactLinks, profile,languages } from "../data";
import { useLanguage } from "../context/LanguageContext";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";

const Contact = () => {
  const controls = useAnimation();
  const { language } = useLanguage();

  useEffect(() => {
    controls.start("show");
  }, [controls]);

  return (
    <div
      className="md:m-12 md:px-48 flex flex-col sm:flex-row gap-10 overflow-hidden"
    >
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{
          hidden: {
            opacity: 0,
            y: 100,
          },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              type: "tween",
              duration: 1,
              delay: 0.2,
            },
          },
        }}
        className='flex-[0.8] md:pb-40 mx-4 sm:mx-auto'
      >
        <h3 className={styles.sectionText}>{language === "en" ? "Contact" : "Contacto"}</h3>
        <p className='mt-8 max-w-2xl text-secondary text-base sm:text-lg leading-relaxed'>
          {language === "en"
            ? "If you want to talk about a role, a collaboration, or an idea worth building, the fastest way to reach me is through email or LinkedIn."
            : "Si quieres hablar sobre una oportunidad, una colaboracion o una idea que valga la pena construir, la forma mas rapida de contactarme es por correo o LinkedIn."}
        </p>

        <div className='mt-10 grid gap-4 sm:grid-cols-2'>
          {contactLinks.map((link) => (
            <a
              key={link.label.en}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className='rounded-2xl border border-white/10 bg-tertiary/70 p-5 transition-transform duration-300 hover:-translate-y-1'
            >
              <p className='text-sm uppercase tracking-[0.2em] text-quaternary'>{link.label[language]}</p>
              <p className='mt-3 text-lg font-semibold text-white'>{link.value[language]}</p>
              <p className='mt-2 text-sm text-secondary'>{link.note[language]}</p>
            </a>
          ))}
        </div>

        <div className='mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8'>
        <p className='text-sm uppercase tracking-[0.2em] text-quaternary'>
          {language === "en" ? "Languages" : "Idiomas"}
        </p>

        <div className='mt-5 grid gap-4 md:grid-cols-2'>
          {languages.map((item) => (
            <div
              key={item.name[language]}
              className='rounded-2xl border border-white/10 bg-tertiary/40 p-5'
            >
              <p className='text-lg font-semibold text-white'>{item.name[language]}</p>
              <p className='mt-2 text-secondary'>{item.level[language]}</p>
            </div>
          ))}
        </div>

        <div className='mt-8 rounded-2xl border border-white/10 bg-white/5 p-6'>
          <p className='text-sm uppercase tracking-[0.2em] text-quaternary'>{language === "en" ? "Based in" : "Ubicado en"}</p>
          <p className='mt-3 text-xl font-semibold text-white'>{profile.location}</p>
        </div>

        

      </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
