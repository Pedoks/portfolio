import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    document.querySelector("#introduction")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white dark:bg-slate-950 border-t border-[var(--border)] transition-colors duration-300 ease-in-out">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8">
          {/* Name + tagline */}
          <div className="text-center sm:text-left">
            <p className="font-semibold text-slate-900 dark:text-white">
              Alfred Ernest A. Belles
            </p>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-xs">
              Full-stack developer building web and mobile products from
              concept to deployment.
            </p>
          </div>

          {/* Socials + back to top */}
          <div className="flex flex-col items-center sm:items-end gap-4">
            <div className="flex items-center gap-4">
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
              <a
                href="mailto:alfredernest.belles@gmail.com"
                aria-label="Email"
                className="text-slate-500 dark:text-slate-400 hover:text-[#3B5BFD] dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-[#3B5BFD] dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
            >
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] text-center text-xs font-mono text-slate-400 dark:text-slate-500">
          <p>© {year} Alfred Ernest A. Belles. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}