import { useEffect, useRef } from "react";
import { useAnimation, useInView, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { SITE } from "../lib/site";
import GlitchPhotoSwitcher from "./GlitchPhotoSwitcher";
import WetPaintButton from "./WetPaintButton";

const handleContactClick = () => {
  window.location.href = `mailto:${SITE.email}`;
};

const handleCvClick = () => {
  const link = document.createElement("a");
  link.href = SITE.cvUrl;
  link.download = "Mark_Porter_CV.docx";
  link.click();
};

const WaterDropHero = () => {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden bg-slate-900 px-8 py-16 text-slate-100 md:px-12">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center md:flex-row md:space-x-12">
        {/* Text Content */}
        <div className="relative z-10 mb-6 flex-1 text-center md:mb-0 md:text-left">
          <Reveal>
            <h1 className="pointer-events-auto text-5xl font-black text-slate-100 md:text-7xl">
              Hi, I'm Mark<span className="text-indigo-500">.</span>
            </h1>
          </Reveal>
          <Reveal>
            <h2 className="pointer-events-auto my-2 text-xl text-slate-400 md:my-4 md:text-3xl">
              I'm a{" "}
              <span className="font-semibold text-indigo-500">
                Founding Engineer at RelaxAI
              </span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="pointer-events-auto mx-auto max-w-xl text-sm text-slate-300 md:mx-0 md:text-base">
              I've spent the last 8 years building and scaling software — from
              AI platforms and infrastructure as code to full-stack web, mobile
              and developer tooling. These days I'm building at RelaxAI.
            </p>
          </Reveal>
          <Reveal>
            <div className="flex-auto flex w-full flex-col items-start justify-start space-x-4 space-y-6 place-content-center bg-slate-900 py-8 md:flex-row md:items-center md:justify-start md:space-x-4 md:space-y-0">
              <WetPaintButton onClick={handleContactClick} text="Contact Me" />
              <WetPaintButton onClick={handleCvClick} text="Download My CV" />
              <WetPaintButton onClick={() => navigate("/blog")} text="Read the Blog" />
            </div>
          </Reveal>
        </div>
        {/* Image/Photo Switcher */}
        <motion.div className="mt-8 w-full max-w-xs flex-1 md:mt-0 md:max-w-md">
          <GlitchPhotoSwitcher />
        </motion.div>
      </div>
    </section>
  );
};

export const Reveal = ({ children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const mainControls = useAnimation();
  const slideControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
      slideControls.start("visible");
    }
  }, [isInView]);

  return (
    <div ref={ref} className="relative w-fit overflow-hidden">
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={slideControls}
        transition={{ duration: 0.5, ease: "easeIn" }}
        className="absolute bottom-1 left-0 right-0 top-1 z-20 bg-indigo-600"
      />
    </div>
  );
};

export default WaterDropHero;
