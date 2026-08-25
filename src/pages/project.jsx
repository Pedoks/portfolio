import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";

// --- Screenshot imports ---
// Hometail — web
import ht0 from "../assets/ht0.jpg";
import ht1 from "../assets/ht1.jpg";
import ht2 from "../assets/ht2.jpg";
import ht3 from "../assets/ht3.jpg";
import ht4 from "../assets/ht4.jpg";
import ht5 from "../assets/ht5.jpg";
import ht6 from "../assets/ht6.jpg";
import ht7 from "../assets/ht7.jpg";

// Hometail — mobile
import htm0 from "../assets/htm0.jpg";
import htm1 from "../assets/htm1.jpg";
import htm2 from "../assets/htm2.jpg";
import htm3 from "../assets/htm3.jpg";
import htm4 from "../assets/htm4.jpg";
import htm5 from "../assets/htm5.jpg";
import htm6 from "../assets/htm6.jpg";
import htm7 from "../assets/htm7.jpg";
import htm8 from "../assets/htm8.jpg";
import htm9 from "../assets/htm9.jpg";
import htm10 from "../assets/htm10.jpg";
import htm11 from "../assets/htm11.jpg";
import htm12 from "../assets/htm12.jpg";

// Paladin Insurance
import pi0 from "../assets/pi0.jpg";
import pi1 from "../assets/pi1.jpg";
import pi2 from "../assets/pi2.jpg";
import pi3 from "../assets/pi3.jpg";
import pi4 from "../assets/pi4.jpg";
import pi5 from "../assets/pi5.jpg";
import pi6 from "../assets/pi6.jpg";
import pi7 from "../assets/pi7.jpg";
import pi8 from "../assets/pi8.jpg";

// KondoKo
import kk0 from "../assets/kk0.jpg";
import kk1 from "../assets/kk1.jpg";
import kk2 from "../assets/kk2.jpg";
import kk3 from "../assets/kk3.jpg";
import kk4 from "../assets/kk4.jpg";
import kk5 from "../assets/kk5.jpg";
import kk6 from "../assets/kk6.jpg";
import kk7 from "../assets/kk7.jpg";
import kk8 from "../assets/kk8.jpg";

const HOMETAIL_WEB = [ht0, ht1, ht2, ht3, ht4, ht5, ht6, ht7];
const HOMETAIL_MOBILE = [
  htm0, htm1, htm2, htm3, htm4, htm5, htm6, htm7, htm8, htm9, htm10, htm11, htm12,
];
const PALADIN_IMAGES = [pi0, pi1, pi2, pi3, pi4, pi5, pi6, pi7, pi8];
const KONDOKO_IMAGES = [kk0, kk1, kk2, kk3, kk4, kk5, kk6, kk7, kk8];

const PROJECTS = [
  {
    id: "hometail",
    title: "Hometail",
    subtitle: "Las Piñas City Stray Animal Reporting Web & Mobile App",
    description:
      "A full-stack web and mobile application for pet adoption, rehoming, and crowdsourced stray animal reporting, with geotagged photo submissions and real-time status notifications.",
    tags: ["Flutter", "React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    hasToggle: true,
    imageSets: { web: HOMETAIL_WEB, mobile: HOMETAIL_MOBILE },
  },
  {
    id: "paladin",
    title: "Paladin Insurance",
    subtitle: "Corporate Website for Wilshire Financial Network",
    description:
      "A modern, responsive corporate website with a full admin dashboard, real-time Socket.IO notifications, and JWT-secured CRUD for testimonials, service requests, and contacts.",
    tags: ["React.js", "Tailwind CSS", "Socket.IO", "Admin Dashboard"],
    hasToggle: false,
    images: PALADIN_IMAGES,
  },
  {
    id: "kondoko",
    title: "KondoKo",
    subtitle: "Inventory & Key Management System",
    description:
      "An end-to-end inventory and key management system with barcode scanning, JWT-secured REST APIs, and a scan-to-return validation flow, replacing a fully manual process.",
    tags: ["Flutter", "C#/.NET", "MongoDB"],
    hasToggle: false,
    images: KONDOKO_IMAGES,
  },
];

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

// One shared detail modal for the whole section — image carousel + full project
// info side by side on desktop, stacked and scrollable on mobile
function ProjectModal({ project, initialTab, initialIndex, onClose }) {
  const [tab, setTab] = useState(initialTab || "web");
  const [index, setIndex] = useState(initialIndex || 0);

  const images = project.hasToggle ? project.imageSets[tab] : project.images;

  // Reset image position whenever the active set changes
  useEffect(() => {
    setIndex(0);
  }, [tab]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full h-full sm:w-[92vw] sm:h-[85vh] sm:max-w-5xl sm:max-h-[720px] lg:max-w-6xl bg-white dark:bg-slate-900 sm:rounded-2xl overflow-hidden"
      >
        {/* Close button — pinned to the outer shell so it stays put while content scrolls */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-30 w-9 h-9 flex items-center justify-center rounded-full bg-slate-900/60 text-white hover:bg-slate-900/80 transition-colors duration-300 ease-in-out"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scroll wrapper — whole thing scrolls on mobile, only the info panel scrolls on desktop */}
        <div className="w-full h-full overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row">
          {/* Image panel */}
          <div className="relative w-full lg:w-3/5 h-64 sm:h-80 lg:h-full flex-shrink-0 bg-slate-100 dark:bg-slate-800">
            {project.hasToggle && (
              <div className="absolute top-3 left-3 z-20 flex gap-1 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm rounded-full p-1 border border-[var(--border)]">
                {["web", "mobile"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors duration-300 ease-in-out ${
                      tab === t
                        ? "bg-[#3B5BFD] text-white"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-in-out ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex((i) => (i - 1 + images.length) % images.length);
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-950/80 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 transition-colors duration-300 ease-in-out"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex((i) => (i + 1) % images.length);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-950/80 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 transition-colors duration-300 ease-in-out"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-slate-900/60 text-white text-[11px] font-mono">
                {index + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Info panel */}
          <div className="w-full lg:w-2/5 lg:h-full p-5 sm:p-7 lg:overflow-y-auto">
            <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#3B5BFD] dark:text-blue-400">
              {project.subtitle}
            </p>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--border)] text-slate-600 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onOpenModal }) {
  const [ref, inView] = useInView();
  const [tab, setTab] = useState("web"); // only used when project.hasToggle
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const images = project.hasToggle ? project.imageSets[tab] : project.images;

  // Reset carousel position whenever the active image set changes
  useEffect(() => {
    setCurrent(0);
  }, [tab]);

  // Auto-rotate, paused on hover
  useEffect(() => {
    if (paused || images.length <= 1) return;
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, 4000);
    return () => clearInterval(t);
  }, [paused, images.length]);

  const goPrev = (e) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + images.length) % images.length);
  };
  const goNext = (e) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % images.length);
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 100}ms` : "0ms" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`group rounded-2xl border border-[var(--border)] overflow-hidden bg-white dark:bg-slate-900 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow)] hover:-translate-y-1 transition-all duration-500 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Screenshot / carousel area */}
      <div className="relative h-56 sm:h-64 bg-slate-100 dark:bg-slate-800">
        {/* Web/Mobile toggle — Hometail only */}
        {project.hasToggle && (
          <div className="absolute top-3 left-3 z-20 flex gap-1 bg-white/90 dark:bg-slate-950/90 backdrop-blur-sm rounded-full p-1 border border-[var(--border)]">
            {["web", "mobile"].map((t) => (
              <button
                key={t}
                onClick={(e) => {
                  e.stopPropagation();
                  setTab(t);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors duration-300 ease-in-out ${
                  tab === t
                    ? "bg-[#3B5BFD] text-white"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        <div
          className="relative w-full h-full cursor-pointer"
          onClick={() => onOpenModal(project, tab, current)}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${project.title} screenshot ${i + 1}`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-in-out ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Hover overlay — lightbox trigger */}
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-300 ease-in-out">
            <span className="opacity-0 group-hover:opacity-100 flex items-center gap-2 text-white text-sm font-medium transition-opacity duration-300 ease-in-out">
              <Expand className="w-4 h-4" />
              View screenshots
            </span>
          </div>

          {/* Prev / next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-950/80 text-slate-700 dark:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-950/80 text-slate-700 dark:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Position indicator — dots for small sets, counter for larger ones */}
          {images.length > 1 &&
            (images.length <= 6 ? (
              <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1.5">
                {images.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ease-in-out ${
                      i === current ? "bg-white w-4" : "bg-white/50 w-1.5"
                    }`}
                  />
                ))}
              </div>
            ) : (
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/60 text-white text-[10px] font-mono">
                {current + 1} / {images.length}
              </div>
            ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-[#3B5BFD] dark:text-blue-400">
          {project.subtitle}
        </p>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--border)] text-slate-600 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [headerRef, headerInView] = useInView();
  const [modal, setModal] = useState(null); // { project, tab, index } | null

  const openModal = (project, tab, index) => setModal({ project, tab, index });
  const closeModal = () => setModal(null);

  return (
    <section
      id="projects"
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
            ~/alfred-belles $ ls projects/
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Projects
          </h2>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenModal={openModal}
            />
          ))}
        </div>
      </div>

      {modal && (
        <ProjectModal
          project={modal.project}
          initialTab={modal.tab}
          initialIndex={modal.index}
          onClose={closeModal}
        />
      )}
    </section>
  );
}