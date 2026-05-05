import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { close, menu } from "../assets";
import { navLinks } from "../data";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [active, setActive] = useState("hero");
  const [toggle, setToggle] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const sections = document.querySelectorAll("div[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50% 0px'
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <nav
      className="w-full flex items-center sm:bg-none px-4 pt-4 sm:px-16 sm:py-10 fixed z-40 pointer-events-none"
    >
      <div className='w-full flex justify-between items-start mx-auto'>
        <Link
          to='/'
          className='flex items-start pointer-events-auto'
          onClick={() => {
            setActive("hero");
            window.scrollTo(0, 0);
          }}
        >
          <p className='text-white text-[26px] lg:text-[36px] font-bold cursor-pointer flex sm:bg-transparent bg-black/35 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)]'>
            EC
          </p>
        </Link>

        <div className='hidden sm:flex flex-col items-end gap-5'>
          <button
            type='button'
            onClick={toggleLanguage}
            className='pointer-events-auto rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold tracking-[0.2em] text-white transition-colors hover:bg-white/10'
          >
            {language === "en" ? "ES" : "EN"}
          </button>
        <ul className='list-none flex flex-col gap-5'>
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`relative flex items-center ${
                active === nav.id ? "text-white" : "text-slate-500"
              } hover:text-white text-[18px] lg:text-[24px] font-bold pointer-events-auto cursor-pointer`}
              onClick={() => setActive(nav.id)}
            >
              {active === nav.id && (
                <div className="fixed right-10 w-2 h-6 lg:h-8 bg-quaternary"></div>
              )}
              <a href={`#${nav.id}`}>{nav.title[language]}</a>
            </li>
          ))}
        </ul>
        </div>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <div className='pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-black/45 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'>
            <div className='hidden xs:flex flex-col leading-none'>
              <span className='text-[10px] uppercase tracking-[0.24em] text-slate-400'>
                {language === "en" ? "Explore" : "Explora"}
              </span>
              <span className='text-xs font-semibold text-white'>
                {navLinks.find((nav) => nav.id === active)?.title[language] || "Hero"}
              </span>
            </div>
          <button
            type='button'
            onClick={toggleLanguage}
            className='rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold tracking-[0.2em] text-white transition-colors hover:bg-white/15'
          >
            {language === "en" ? "ES" : "EN"}
          </button>
            <button
              type='button'
              onClick={() => setToggle(!toggle)}
              className='flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 transition-colors hover:bg-white/15'
              aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            >
              <img
                src={toggle ? close : menu}
                alt=''
                className='w-[20px] h-[20px] object-contain'
              />
            </button>
          </div>

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } flex-col gap-4 absolute top-20 right-4 left-4 z-30 rounded-3xl border border-white/10 bg-black/70 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl pointer-events-auto`}
          >
            <div className='flex items-center justify-between border-b border-white/10 pb-3'>
              <div>
                <p className='text-[10px] uppercase tracking-[0.24em] text-slate-400'>
                  {language === "en" ? "Navigation" : "Navegacion"}
                </p>
                <p className='mt-1 text-sm font-semibold text-white'>
                  {language === "en" ? "Jump to a section" : "Ir a una seccion"}
                </p>
              </div>
              <span className='rounded-full border border-quaternary/30 bg-quaternary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-quaternary'>
                {navLinks.find((nav) => nav.id === active)?.title[language] || "Hero"}
              </span>
            </div>
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-3'>
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className='w-full'
                >
                  <a
                    href={`#${nav.id}`}
                    className={`block w-full cursor-pointer rounded-2xl border px-4 py-3 text-[15px] font-semibold transition-colors ${
                      active === nav.id
                        ? "border-quaternary/40 bg-quaternary/15 text-white"
                        : "border-white/10 bg-white/5 text-secondary"
                    }`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.id);
                    }}
                  >
                    {nav.title[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
