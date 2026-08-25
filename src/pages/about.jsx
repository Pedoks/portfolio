import React, { useEffect, useRef, useState } from "react";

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

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section
      id="about"
      className="relative py-14 sm:py-20 px-5 sm:px-8 bg-white dark:bg-slate-950 scroll-mt-16 overflow-hidden transition-colors duration-300 ease-in-out"
    >
      {/* Faint dot grid, consistent with the hero/tech stack sections */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none text-slate-900 dark:text-white"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative max-w-4xl mx-auto transition-all duration-700 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Eyebrow */}
        <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-3">
          ~/alfred-belles $ cat about.md
        </p>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
          Full-stack development, from{" "}
          <span className="text-[#3B5BFD] dark:text-blue-400">
            concept to deployment.
          </span>
        </h2>

        {/* Bio */}
        <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
I'm a full-stack developer with hands-on experience building production-level web and mobile applications for real clients. 
I work across the entire development process, from UI/UX design and frontend development to backend systems, databases, APIs, and deployment. 
I specialize in Flutter, React, Node.js/Express, and C#/.NET, with a focus on building clean, secure, and maintainable applications.
        </p>
      </div>
    </section>
  );
}