import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { NAV_LINKS, SITE } from "../lib/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (id) => {
    setOpen(false);
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 80);
    } else {
      scroll();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg font-black tracking-tight text-white"
        >
          Mark Porter<span className="text-indigo-500">.</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.section}
              onClick={() => goToSection(link.section)}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/blog"
            className={`text-sm font-medium transition-colors hover:text-white ${
              location.pathname.startsWith("/blog")
                ? "text-white"
                : "text-slate-300"
            }`}
          >
            Blog
          </Link>
          <a
            href={SITE.cvUrl}
            download="Mark_Porter_CV.docx"
            className="flex items-center gap-1.5 rounded-full bg-indigo-500 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            CV <FiDownload />
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-2xl text-slate-200 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <button
              key={link.section}
              onClick={() => goToSection(link.section)}
              className="block w-full py-2 text-left font-medium text-slate-200"
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/blog"
            onClick={() => setOpen(false)}
            className="block w-full py-2 text-left font-medium text-slate-200"
          >
            Blog
          </Link>
          <a
            href={SITE.cvUrl}
            download="Mark_Porter_CV.docx"
            className="mt-2 flex w-fit items-center gap-1.5 rounded-full bg-indigo-500 px-3.5 py-1.5 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Download CV <FiDownload />
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
