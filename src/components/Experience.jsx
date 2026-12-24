import { motion } from "framer-motion";
import { EDUCATION, EXPERIENCE } from "../data/experience";

const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Experience = () => {
  return (
    <section
      id="experience-section"
      className="bg-slate-900 px-4 py-20 md:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <FadeUp>
          <h2 className="text-center text-4xl font-black text-white md:text-5xl">
            Where I've worked<span className="text-indigo-500">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
            Eight years in industry, from a degree apprenticeship to founding
            engineer.
          </p>
        </FadeUp>

        <div className="relative mt-14 space-y-10 border-l-2 border-indigo-500/30 pl-6 md:pl-10">
          {EXPERIENCE.map((job, index) => (
            <FadeUp key={`${job.company}-${job.role}`} delay={index * 0.05}>
              <div className="relative rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-lg backdrop-blur-sm">
                <span className="absolute -left-[2.15rem] top-7 h-4 w-4 rounded-full border-2 border-indigo-400 bg-slate-950 md:-left-[3.15rem]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {job.role}
                    </h3>
                    <p className="text-lg font-semibold text-indigo-400">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.current && (
                      <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-indigo-300">
                        Now
                      </span>
                    )}
                    <span className="text-sm font-medium text-slate-400">
                      {job.period}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-slate-300">{job.summary}</p>
                {job.highlights?.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300 md:text-base">
                    {job.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-14">
          <h3 className="text-center text-2xl font-bold text-white">
            Education
          </h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.qualification}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-left"
              >
                <p className="text-lg font-semibold text-white">
                  {edu.qualification}
                </p>
                <p className="mt-1 text-slate-400">
                  {edu.school} · {edu.period}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default Experience;
