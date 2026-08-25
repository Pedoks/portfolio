import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import heroImage from "../assets/portfolio.jpg";

// Roles the typewriter cycles through under the name
const ROLES = ["Full Stack Web Developer", "Full Stack Mobile Developer"];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  // Trigger the load-in animation shortly after mount
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  // --- Typewriter: types a role, pauses, deletes, moves to the next role ---
  const [roleIndex, setRoleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && subIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1400); // pause on full word
    } else if (deleting && subIndex === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 300); // pause on empty before next word
    } else {
      timeout = setTimeout(
        () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
        deleting ? 40 : 80
      );
    }

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, roleIndex]);

  const typedRole = ROLES[roleIndex].substring(0, subIndex);

  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="introduction"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 sm:px-8 bg-white dark:bg-slate-950 overflow-hidden scroll-mt-16 transition-colors duration-300 ease-in-out"
    >
      {/* Faint blueprint-style dot grid, purely decorative */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none text-slate-900 dark:text-white"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Hero text */}
        <div
          className={`transition-all duration-700 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-4">
            ~/alfred-belles $ whoami
            <span className="animate-pulse">_</span>
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Alfred Ernest A. Belles
          </h1>

          <p className="mt-5 font-mono text-base sm:text-lg text-slate-600 dark:text-slate-300 min-h-[1.75rem] flex items-center">
            {typedRole}
            <span className="inline-block w-[2px] h-5 ml-1 bg-[#3B5BFD] dark:bg-blue-400 animate-pulse" />
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => scrollTo(e, "#projects")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#3B5BFD] text-white text-sm font-medium hover:bg-[#2E48D8] transition-colors duration-300 ease-in-out"
            >
              View My Work
            </a>
            <a
              href="#footer"
              onClick={(e) => scrollTo(e, "#footer")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:border-[#3B5BFD] hover:text-[#3B5BFD] dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
            >
              Get In Touch
            </a>
          </div>

          {/* Social icons */}
          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://github.com/Pedoks"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 dark:text-slate-400 hover:text-[#3B5BFD] dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/alfred-belles-90642a409/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 dark:text-slate-400 hover:text-[#3B5BFD] dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div
          className={`relative flex justify-center lg:justify-end transition-all duration-700 ease-out delay-150 ${
            loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Corner brackets — a small nod to a viewfinder / code block */}
            <span className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-[#3B5BFD] dark:border-blue-400 rounded-tl-lg" />
            <span className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[#3B5BFD] dark:border-blue-400 rounded-br-lg" />

            <img
              src={heroImage}
              alt="Portrait of Alfred Ernest A. Belles"
              className="w-full h-full object-cover rounded-3xl shadow-lg shadow-slate-900/5 dark:shadow-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}