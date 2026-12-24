import { motion } from "framer-motion";
import { FiGitBranch, FiRepeat, FiShield, FiTool } from "react-icons/fi";

const FEATURES = [
  {
    Icon: FiTool,
    title: "Tool use & MCP servers",
    body: "I build MCP servers that give LLM agents real access to real systems — golf handicaps and tee times, training logs, Fantasy Premier League, even my bank account. Small, single-purpose tools, an explicit unit on every result, and read-only by default.",
    tags: ["MCP", "Python", "Tool design"],
  },
  {
    Icon: FiGitBranch,
    title: "Multi-agent orchestration",
    body: "I run a roster of agent characters on my Mac — each with its own role, tools and memory. A manager profile owns the request end to end, hands specialist work to the right peer, and they report back through shared channels instead of one giant prompt.",
    tags: ["Agents", "Orchestration", "Hand-offs"],
  },
  {
    Icon: FiShield,
    title: "Human-in-the-loop guardrails",
    body: "Writes are dry-run by default and need an explicit confirm: the agent shows the exact change it would make, and I approve it. Agents propose and preview; they don't get to act unchecked.",
    tags: ["Guardrails", "Approval gates", "Dry runs"],
  },
  {
    Icon: FiRepeat,
    title: "Workflows & automation",
    body: "Repeatable agent jobs wired into CI and local schedules — releases cut from conventional commits, iOS builds archived and uploaded to TestFlight, scheduled digests and checks that run whether or not I'm at the keyboard.",
    tags: ["CI/CD", "GitHub Actions", "Automation"],
  },
];

const AgenticAi = () => {
  return (
    <section id="agentic-section" className="bg-slate-900 px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-center text-4xl font-black text-white md:text-5xl">
            Agentic AI<span className="text-indigo-500">.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
            How I build with agents — tools, orchestration and guardrails.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FEATURES.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-6 shadow-lg transition-colors hover:border-indigo-400/40"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl" />
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-xl text-indigo-300">
                <feature.Icon />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">
                {feature.body}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {feature.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgenticAi;
