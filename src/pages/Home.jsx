import React from "react";
import "../App.css";
import Hero from "../components/Hero";
import Background from "../components/Background";
import SkillsGallery from "../components/SkillsGallery";
import WaterDropHero from "../components/WaterDropHero";
import CardCarousel from "../components/CardCarousel";
import SkillsFuture from "../components/SkillsFuture";
import SpinningBox from "../components/SpinningBox";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import SkillTreeCust from "../components/SkillTree";

function Home() {
  return (
    <div className="App">
      <div className="Background">
        <Background />
      </div>
      <Hero />
      <div id="about-section">
        <WaterDropHero />
      </div>

      <Experience />
      <Projects />
      <CardCarousel />

      <div className="flex flex-col items-center justify-center gap-6 bg-slate-950 px-4 py-12 text-center text-3xl font-semibold text-white sm:text-5xl md:flex-row md:gap-4 md:text-left">
        "If I don't know it, I can{" "}
        <SpinningBox front="Study" bottom="Learn" back="Practice" top="Master" />{" "}
        it."
      </div>

      <section id="skills-section" className="bg-slate-900 px-4 py-20">
        <h2 className="text-center text-4xl font-black text-white md:text-5xl">
          Tech I work with<span className="text-indigo-500">.</span>
        </h2>
        <p className="mx-auto mt-3 mb-10 max-w-xl text-center text-slate-400">
          The tools I've been using recently across cloud, AI and full-stack.
        </p>
        <SkillsGallery />

        <div className="mt-16">
          <h3 className="mb-6 text-center text-2xl font-bold text-white md:text-3xl">
            The skill tree
          </h3>
          <SkillTreeCust />
        </div>

        <div className="mt-16 flex flex-row items-center justify-center py-6 text-3xl font-semibold text-white md:text-5xl">
          Next on my list<span className="text-indigo-500">...</span>
        </div>
        <SkillsFuture />
      </section>
    </div>
  );
}

export default Home;
