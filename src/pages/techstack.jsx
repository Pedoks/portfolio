import React, { useEffect, useRef, useState } from "react";
import {
  SiFlutter,
  SiReact,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiPhp,
  SiDotnet,
  SiGit,
  SiFigma,
} from "react-icons/si";
import { Coffee, Code2 } from "lucide-react";

// --- Reveal-on-scroll hook: fires once when the element enters the viewport ---
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

// Category groups — each item carries its real brand color (from Simple Icons).
// `darkColor` overrides for the couple of logos too dark to read on a near-black background.
// Java/VS Code have no brand logo, so they use a neutral generic icon instead.
const CATEGORIES = [
  {
    label: "Mobile",
    items: [
      { name: "Flutter", Icon: SiFlutter, color: "#02569B", darkColor: "#29B6F6" },
      { name: "React Native", Icon: SiReact, color: "#61DAFB" },
    ],
  },
  {
    label: "Web",
    items: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress, color: "#0A0A0A", darkColor: "#F1F5F9" },
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#663399" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    label: "Database",
    items: [
      { name: "Firebase", Icon: SiFirebase, color: "#DD2C00" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    label: "Languages",
    items: [
      { name: "Java", Icon: Coffee, color: "#64748B", darkColor: "#94A3B8" },
      { name: "C# / .NET", Icon: SiDotnet, color: "#512BD4" },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git / GitHub", Icon: SiGit, color: "#F03C2E" },
      { name: "VS Code", Icon: Code2, color: "#64748B", darkColor: "#94A3B8" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
    ],
  },
];

function CategoryGroup({ category }) {
  const [ref, inView] = useInView();

  return (
    <div ref={ref} className="mb-8 last:mb-0">
      <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
        {category.label}
      </h3>

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
        {category.items.map((item, i) => {
          const Icon = item.Icon;
          return (
            <div
              key={item.name}
              style={{
                transitionDelay: inView ? `${i * 40}ms` : "0ms",
                "--icon-color": item.color,
                "--icon-color-dark": item.darkColor || item.color,
              }}
              className={`group flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-[var(--border)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)] hover:shadow-[var(--shadow)] hover:-translate-y-0.5 transition-all duration-500 ease-out ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--icon-color)] dark:text-[var(--icon-color-dark)] transition-transform duration-300 ease-in-out group-hover:scale-110" />
              <span className="text-[11px] text-center text-slate-600 dark:text-slate-300 leading-tight">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TechStack() {
  const [headerRef, headerInView] = useInView();

  return (
    <section
      id="techstack"
      className="relative py-14 sm:py-20 px-5 sm:px-8 bg-white dark:bg-slate-950 scroll-mt-16 overflow-hidden transition-colors duration-300 ease-in-out"
    >
      {/* Faint dot grid, consistent with the hero section */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none text-slate-900 dark:text-white"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`mb-8 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-3">
            ~/alfred-belles $ ls stack/
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Tech Stack
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Tools and technologies I work with
          </p>
        </div>

        {/* Category groups */}
        {CATEGORIES.map((category) => (
          <CategoryGroup key={category.label} category={category} />
        ))}
      </div>
    </section>
  );
}