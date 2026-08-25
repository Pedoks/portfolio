import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import resumePdf from "../assets/Belles-CV.pdf";

// Nav link data — order matches the page's section flow
const NAV_LINKS = [
  { href: "#introduction", label: "Introduction" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#techstack", label: "Tech Stack" },
  { href: "#things-i-do", label: "Things I Do" },
  { href: "#projects", label: "Projects" },
  { href: "#footer", label: "Contact" },
];

// Desktop-nav "gather to center" choreography
const CENTER_INDEX = Math.floor((NAV_LINKS.length - 1) / 2); // middle link
const MAX_DISTANCE = Math.max(
  ...NAV_LINKS.map((_, i) => Math.abs(i - CENTER_INDEX))
);
const LINK_STEP = 46; // px each link travels per unit of distance when gathered

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- Active section tracking ---
  const [activeSection, setActiveSection] = useState(NAV_LINKS[0].href);

  // --- Desktop nav choreography state ---
  const [entered, setEntered] = useState(false); // links have panned in once
  const [spread, setSpread] = useState(false); // true = links visible/spread, false = gathered to center dot
  const [collapseArmed, setCollapseArmed] = useState(false); // auto-gather behavior is live
  const desktopNavRef = useRef(null);
  const collapseTimerRef = useRef(null);

  // Pan links in from a gathered state on load
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const t = setTimeout(
      () => {
        setEntered(true);
        setSpread(true);
      },
      reduceMotion ? 0 : 120
    );
    return () => clearTimeout(t);
  }, []);

  // Once settled, gather the links back into a center marker
  useEffect(() => {
    if (!entered) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return; // keep links visible, skip the gather/expand dance
    const t = setTimeout(() => {
      setCollapseArmed(true);
      setSpread(false);
    }, 1400);
    return () => clearTimeout(t);
  }, [entered]);

  useEffect(() => () => clearTimeout(collapseTimerRef.current), []);

  const expandLinks = () => {
    clearTimeout(collapseTimerRef.current);
    setSpread(true);
  };

  const gatherLinks = () => {
    if (!collapseArmed) return; // still in the initial entrance window
    collapseTimerRef.current = setTimeout(() => setSpread(false), 250);
  };

  const handleDesktopNavBlur = (e) => {
    if (desktopNavRef.current && desktopNavRef.current.contains(e.relatedTarget)) return;
    gatherLinks();
  };

  // --- Dark mode: read saved preference on mount, apply to <html> ---
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark =
      stored === "dark" ||
      (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // --- Scroll shadow/background polish ---
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // --- Active section highlight: watch each section, track the one in view ---
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the largest visible ratio among currently-intersecting sections
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        // Bias toward the section occupying the middle band of the viewport
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800"
          : "bg-white dark:bg-slate-950 border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Layout placeholder — keeps justify-between spacing balanced now that the logo mark is gone */}
        <div aria-hidden="true" />

        {/* Desktop nav links — pan in, then gather to a center dot until hovered/focused */}
        <div
          ref={desktopNavRef}
          className="relative hidden lg:flex items-center"
          onMouseEnter={expandLinks}
          onMouseLeave={gatherLinks}
          onFocus={expandLinks}
          onBlur={handleDesktopNavBlur}
        >
          <ul
            style={{ transitionDelay: spread ? "0ms" : "500ms" }}
            className={`flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/70 dark:bg-slate-900/50 backdrop-blur-sm px-2.5 py-2 transition-opacity duration-300 ease-in-out ${
              spread ? "opacity-100" : "opacity-0"
            }`}
          >
            {NAV_LINKS.map((link, i) => {
              const distance = i - CENTER_INDEX;
              const delay = spread
                ? Math.abs(distance) * 55
                : (MAX_DISTANCE - Math.abs(distance)) * 45;
              const isActive = activeSection === link.href;
              return (
                <li
                  key={link.href}
                  style={{
                    transform: spread
                      ? "translateX(0) scale(1)"
                      : `translateX(${-distance * LINK_STEP}px) scale(0.9)`,
                    transitionDelay: `${delay}ms`,
                  }}
                  className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    spread
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={`block px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ease-in-out ${
                      isActive
                        ? "bg-[var(--accent-bg)] text-[#3B5BFD] dark:text-blue-400"
                        : "text-slate-600 dark:text-slate-300 hover:bg-[var(--accent-bg)] hover:text-[#3B5BFD] dark:hover:text-blue-400"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Center marker shown while links are gathered */}
          <span
            aria-hidden="true"
            style={{ transitionDelay: !spread ? "550ms" : "0ms" }}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--accent-bg)] font-mono text-sm tracking-widest text-[#3B5BFD] dark:text-blue-400 transition-all duration-300 ease-in-out ${
              !spread ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
          >
            {"</>"}
          </span>
        </div>

        {/* Right cluster: resume + theme toggle + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href={resumePdf}
            download="Belles-CV.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs px-4 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#3B5BFD] hover:text-[#3B5BFD] dark:hover:border-blue-400 dark:hover:text-blue-400 transition-colors duration-300 ease-in-out"
          >
            <Download className="w-3.5 h-3.5" />
            resume
          </a>

          {/* Dark / light toggle — sun/moon crossfade + rotate */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300 ease-in-out"
          >
            <Sun
              className={`absolute w-[18px] h-[18px] transition-all duration-300 ease-in-out ${
                isDark ? "opacity-0 -rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
              }`}
            />
            <Moon
              className={`absolute w-[18px] h-[18px] transition-all duration-300 ease-in-out ${
                isDark ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-50"
              }`}
            />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300 ease-in-out"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — slides down smoothly via max-height transition */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-96 border-t border-slate-200 dark:border-slate-800" : "max-h-0"
        }`}
      >
        <ul className="bg-white dark:bg-slate-950 px-5 py-3.5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`block px-2 py-3 rounded-lg text-sm font-medium transition-colors duration-300 ease-in-out ${
                    isActive
                      ? "bg-[var(--accent-bg)] text-[#3B5BFD] dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#3B5BFD] dark:hover:text-blue-400"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li className="pt-1 pb-3">
            <a
              href={resumePdf}
              download="Belles-CV.pdf"
              className="inline-flex items-center gap-1.5 font-mono text-xs px-4 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}