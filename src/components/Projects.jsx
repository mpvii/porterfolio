import { useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiLock } from "react-icons/fi";
import { PROJECTS } from "../data/projects";

const TABS = [
  { id: "all", label: "All" },
  { id: "open-source", label: "Open source" },
  { id: "concept", label: "Concepts" },
];

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.kind === filter);

  return (
    <section
      id="projects-section"
      className="bg-slate-950 px-4 py-20 md:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-center text-4xl font-black text-white md:text-5xl">
            Things I've built<span className="text-indigo-500">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            Open-source tools on my GitHub, plus a few personal concepts whose
            code is private.
          </p>
        </motion.div>

        <div className="mt-8 flex justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                filter === tab.id
                  ? "bg-indigo-500 text-white"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <motion.article
              key={project.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg transition-all hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-indigo-300">
                    {project.language}
                  </p>
                </div>
                {project.kind === "open-source" ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <FiExternalLink />
                  </a>
                ) : (
                  <span
                    title="Concept — code is proprietary"
                    className="rounded-lg p-2 text-slate-500"
                  >
                    <FiLock />
                  </span>
                )}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 border-t border-white/10 pt-3 text-xs font-medium">
                {project.kind === "open-source" ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-indigo-300 hover:text-indigo-200"
                  >
                    View on GitHub <FiExternalLink />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    Concept · code private
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
