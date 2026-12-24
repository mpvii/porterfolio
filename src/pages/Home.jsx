import React from "react";
import "../App.css";
import Hero from "../components/Hero";
import Background from "../components/Background";
import WaterDropHero from "../components/WaterDropHero";
import CardCarousel from "../components/CardCarousel";
import SpinningBox from "../components/SpinningBox";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import AgenticAi from "../components/AgenticAi";
import Skills from "../components/Skills";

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
      <AgenticAi />
      <CardCarousel />

      <div className="flex flex-col items-center justify-center gap-6 bg-slate-950 px-4 py-12 text-center text-3xl font-semibold text-white sm:text-5xl md:flex-row md:gap-4 md:text-left">
        "If I don't know it, I can{" "}
        <SpinningBox front="Study" bottom="Learn" back="Practice" top="Master" />{" "}
        it."
      </div>

      <Skills />
    </div>
  );
}

export default Home;
