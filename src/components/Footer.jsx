import { SocialIcon } from "react-social-icons";
import { Link } from "react-router-dom";
import { SITE } from "../lib/site";

export default function Footer() {
  return (
    <footer
      id="footer-section"
      className="z-10 border-t border-white/10 bg-slate-950 py-16 transition-transform"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <p className="text-2xl font-black text-white">
          Let's build something<span className="text-indigo-500">.</span>
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
          The fastest way to reach me is email or LinkedIn.
        </p>
        <div className="mt-6 flex flex-row justify-center space-x-4 px-4">
          <SocialIcon
            className="hover:scale-105 active:scale-95 hover:transition-all"
            url={SITE.linkedin}
            bgColor="#6366F1"
            aria-label="LinkedIn"
          />
          <SocialIcon
            className="hover:scale-105 active:scale-95 hover:transition-all"
            url={SITE.github}
            bgColor="#6366F1"
            aria-label="GitHub"
          />
          <SocialIcon
            className="hover:scale-105 active:scale-95 hover:transition-all"
            url={`mailto:${SITE.email}`}
            bgColor="#6366F1"
            aria-label="Email"
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-400">
          <a href={`mailto:${SITE.email}`} className="hover:text-white">
            {SITE.email}
          </a>
          <span className="hidden sm:inline text-slate-600">·</span>
          <Link to="/blog" className="hover:text-white">
            Blog
          </Link>
          <span className="hidden sm:inline text-slate-600">·</span>
          <a
            href={SITE.githubRepo}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            Source
          </a>
        </div>
        <div className="p-4 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Mark Porter
        </div>
      </div>
    </footer>
  );
}
