import { lazy, Suspense, useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Position from "./Position";

const SpacemanCanvas = lazy(() => import("./Spaceman"));

const Hero = () => {
  const [showSpaceman, setShowSpaceman] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;

    if (isSmallScreen) {
      return undefined;
    }

    const loadCanvas = () => setShowSpaceman(true);
    const idleId = window.requestIdleCallback
      ? window.requestIdleCallback(loadCanvas, { timeout: 1500 })
      : window.setTimeout(loadCanvas, 800);

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, []);

  return (
    <section className="parallax">
      <div className='parallax__content absolute top-[10%] sm:top-[16%] lg:top-[24%] w-full mx-auto lg:pl-[38vh] lg:pr-[30vh] xl:pl-96 xl:pr-72 2xl:px-40 3xl:px-60 flex flex-col lg:flex-row items-start z-10'>
        <div className="flex-1 lg:mb-0">
          <h1 className='font-medium text-white text-[30px] xs:text-[50px] sm:text-[68px] md:text-[80px] lg:text-[100px] 2xl:text-[180px] leading-[110px] 2xl:leading-[160px]'>
            ELEAZAR CONDORI
          </h1>
          <Position />
        </div>
        <div className="flex-1 flex justify-start lg:justify-end mt-4 sm:mt-14 ml-8 xs:ml-[-4vh] sm:ml-[-17vh] md:ml-[-26vh] lg:mt-10 2xl:mt-0">
          <div className='font-bold text-[20px] sm:text-[30px] md:text-[36px] 2xl:text-[46px] sm:leading-[40px] md:leading-[50px] 2xl:leading-[60px] streaky-glow max-w-sm 2xl:max-w-lg text-white text-left'>
            {language === "en" ? "Strong desire" : "Gran deseo"} <br/> {language === "en" ? "to contribute to projects that drive meaningful change." : "de contribuir a proyectos que"}
            <br/> {language === "es" ? "generen un cambio real." : ""}
          </div>
        </div>
      </div>

      <img className="parallax__stars" src="./parallax/1Stars.svg" alt="" fetchpriority="high" />
      <img className="parallax__planets" src="./parallax/2Planets.svg" alt="" decoding="async" />
      <img className="parallax__mountain1" src="./parallax/3Mountain.svg" alt="" decoding="async" />
      <img className="parallax__mountain2" src="./parallax/4Mountain.svg" alt="" decoding="async" />
      <img className="parallax__crater" src="./parallax/5Crater.svg" alt="" decoding="async" />
      <img className="parallax__sun" src="./parallax/6Sun.svg" alt="" decoding="async" />

      {showSpaceman && (
        <Suspense fallback={null}>
          <SpacemanCanvas />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;
