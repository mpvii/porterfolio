import { motion } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";
import { NEXT_SKILLS, SKILL_GROUPS } from "../data/skills";

const Chip = ({ name, Icon, color }) => (
  <span className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white">
    <Icon size={22} className="shrink-0" {...(color && { color })} />
    {name}
  </span>
);

const Skills = () => {
  return (
    <section id="skills-section" className="bg-slate-900 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-center text-4xl font-black text-white md:text-5xl">
            Skills &amp; tools<span className="text-indigo-500">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
            What I've been working with recently — grouped by where it fits.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-lg transition-colors hover:border-indigo-400/40"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl" />
              <h3 className="text-xl font-bold text-white">{group.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{group.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Chip key={skill.name} {...skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-2xl border border-dashed border-indigo-400/30 bg-slate-950/40 p-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <FiTrendingUp className="text-indigo-400" />
            <h3 className="text-lg font-bold text-white">
              Next on my list<span className="text-indigo-500">...</span>
            </h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {NEXT_SKILLS.map((skill) => (
              <Chip key={skill.name} {...skill} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
