import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useEffect } from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import {
  useMotionTemplate,
  useMotionValue,
  motion,
  animate,
} from "framer-motion";
import { SITE } from "../lib/site";

const handleCvClick = () => {
  const link = document.createElement("a");
  link.href = SITE.cvUrl;
  link.download = "Mark_Porter_CV.docx";
  link.click();
};

const COLORS_TOP = ["#6366F1", "#FC037B", "#00EAFF"];

const handleClick = () => {
  document.getElementById("about-section").scrollIntoView();
};

export const Hero = () => {
  const color = useMotionValue(COLORS_TOP[0]);

  useEffect(() => {
    animate(color, COLORS_TOP, {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, []);

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, #020617 50%, ${color})`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  return (
    <motion.section
      id="home-section"
      style={{
        backgroundImage,
      }}
      className="relative grid min-h-screen place-content-center overflow-hidden bg-gray-950 px-4 py-24 text-gray-200"
    >
      <div className="relative z-10 flex flex-col items-center">
        <motion.button
          onClick={() => handleCvClick()}
          className="group relative mb-1.5 flex w-fit items-center gap-1.5 rounded-full bg-gray-600/50 px-3 py-1.5 text-sm hover:scale-105 active:scale-95"
        >
          Download My CV
          <FiDownload className="transition-transform group-hover:rotate-12 group-hover:scale-105 group-active:-rotate-45" />
        </motion.button>
        <h1 className="max-w-3xl bg-gradient-to-br from-white to-gray-400 bg-clip-text text-center text-5xl font-black leading-tight text-transparent sm:text-5xl sm:leading-tight md:text-7xl md:leading-tight">
          Mark Porter
        </h1>
        <h2 className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-400">
          {SITE.location}
        </h2>
        <p className="my-6 max-w-xl text-center text-base font-black leading-relaxed md:text-lg md:leading-relaxed">
          Founding Engineer at RelaxAI
        </p>
        <p className="mb-6 -mt-3 max-w-lg text-center text-sm text-slate-400 md:text-base">
          Cloud, AI infrastructure and full-stack engineering.
        </p>
        <motion.button
          style={{
            border,
            boxShadow,
          }}
          whileHover={{
            scale: 1.015,
          }}
          whileTap={{
            scale: 0.985,
          }}
          className="group relative flex w-fit items-center gap-1.5 rounded-lg bg-gray-950/10 px-4 py-2 text-gray-50 transition-colors hover:bg-gray-950/50"
          onClick={handleClick}
        >
          Learn about me!
          <FiArrowRight className="transition-transform group-hover:rotate-45 group-active:-rotate-12" />
        </motion.button>
      </div>

      <div className="absolute inset-0 z-0">
        <Canvas>
          <Stars radius={50} count={2500} factor={4} fade speed={2} />
        </Canvas>
      </div>
    </motion.section>
  );
};

export default Hero;
