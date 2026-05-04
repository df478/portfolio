import { lazy, Suspense, useRef } from "react";
import { BrowserRouter } from "react-router-dom";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

const Portfolio = lazy(() => import("./components/Portfolio"));
const Experience = lazy(() => import("./components/Experience"));
const Contact = lazy(() => import("./components/Contact"));

const App = () => {
  const wrapperRef = useRef(null);

  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <Navbar />
        <div className='wrapper' ref={wrapperRef}>
          <div id="hero" className='z-10'>
            <Hero />
          </div>
          <Suspense fallback={null}>
            <div id="portfolio" className='relative z-30 bg-primary mt-[-2px]'>
              <Portfolio />
            </div>
            <div id="experience" className='relative z-30 bg-primary'>
              <Experience />
            </div>
            <div id="contact" className='relative z-30 bg-primary'>
              <Contact />
            </div>
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
