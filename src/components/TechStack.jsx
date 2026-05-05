import { languages, techCategories } from "../data";
import { useLanguage } from "../context/LanguageContext";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import TechBadge from "./TechBadge";

const TechStack = () => {
  const { language } = useLanguage();

  return (
    <div className='md:px-20 lg:px-40'>
      <div>
        <h2 className={`${styles.sectionText} text-center md:text-left`}>
          {language === "en" ? "Tech Stack" : "Tecnologias"}
        </h2>
      </div>

      <div className='mt-10 grid gap-6 xl:grid-cols-2'>
        {techCategories.map((category) => (
          <div
            key={category.title.en}
            className='rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8'
          >
            <p className='text-sm uppercase tracking-[0.2em] text-quaternary'>{category.title[language]}</p>
            <div className='mt-6 flex flex-wrap gap-3'>
              {category.items.map((item) => (
                <TechBadge key={item} name={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(TechStack, "stack");
