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

// Internships, most recent first — Wilshire (US) leads both by date and by design
const EXPERIENCE = [
  {
    company: "Wilshire Financial Network LLC.",
    role: "Fullstack Web Developer Intern",
    description:
      "Designed and developed a full-stack corporate website for Paladin Insurance — built contact forms, quotation request management, dynamic content admin, and a secure administrative dashboard with real-time Socket.IO notifications.",
    dates: "May 2026 – June 2026",
    location: "Beverly Hills, California, USA",
  },
  {
    company: "SSB Property Management Services OPC",
    role: "Full-Stack Mobile Developer Intern",
    description:
      "Built the KondoKo Inventory Management System end-to-end using Flutter and C#/.NET with MongoDB — key and item management modules with JWT-secured REST APIs, barcode scanning, and Cloudinary image uploads. Designed the UI/UX in Figma and presented directly to the CEO.",
    dates: "March 2026 – May 2026",
    location: "Taguig City, Philippines",
  },
  {
    company: "XURE APP INC.",
    role: "Frontend Mobile Developer Intern",
    description:
      "Developed and shipped React Native screens in a production-level repository, collaborating closely with developers and designers while following clean code and reusable component practices.",
    dates: "November 2025 – February 2026",
    location: "San Juan City, Philippines",
  },
];

// Individual experience card — its own observer so cards stagger in as each enters view
function ExperienceCard({ job, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 100}ms` : "0ms" }}
      className={`p-6 sm:p-7 rounded-2xl border border-[var(--border)] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow)] hover:-translate-y-1 transition-all duration-500 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
        {job.company}
      </h3>
      <p className="mt-1 font-mono text-sm text-[#3B5BFD] dark:text-blue-400">
        {job.role}
      </p>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {job.description}
      </p>

      <div className="mt-6 pt-4 border-t border-[var(--border)] font-mono text-xs text-slate-400 dark:text-slate-500 space-y-1">
        <p>{job.dates}</p>
        <p>{job.location}</p>
      </div>
    </div>
  );
}

export default function Experience() {
  const [headerRef, headerInView] = useInView();

  return (
    <section
      id="experience"
      className="relative py-14 sm:py-20 px-5 sm:px-8 bg-white dark:bg-slate-950 scroll-mt-16 transition-colors duration-300 ease-in-out"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`mb-10 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-3">
            ~/alfred-belles $ cat experience.log
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Professional Experience
          </h2>
        </div>

        {/* Experience cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERIENCE.map((job, i) => (
            <ExperienceCard key={job.company} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}