import React, { useEffect, useRef, useState } from "react";
import { Smartphone, Globe, PenTool, MonitorSmartphone, Webhook, ShieldCheck } from "lucide-react";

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

const SERVICES = [
  {
    title: "Mobile App Development",
    description:
      "Flutter & React Native apps with API and Firebase integration, from prototype to store-ready builds.",
    Icon: Smartphone,
  },
  {
    title: "Full-Stack Web Development",
    description:
      "End-to-end MERN stack builds — from UI components to a deployed, working backend.",
    Icon: Globe,
  },
  {
    title: "UI/UX Design",
    description:
      "Figma prototyping, client presentations, and iterative revisions based on real feedback.",
    Icon: PenTool,
  },
  {
    title: "Responsive UI (Web & Mobile)",
    description:
      "Interfaces that adapt cleanly across breakpoints, built mobile-first for both web and app screens.",
    Icon: MonitorSmartphone,
  },
  {
    title: "API Integration",
    description:
      "Connecting frontends to REST APIs and third-party services — Firebase, Cloudinary, payment gateways, and more.",
    Icon: Webhook,
  },
  {
    title: "Server Security",
    description:
      "Rate limiting, JWT authentication, CORS, and request sanitization to keep backends locked down.",
    Icon: ShieldCheck,
  },
];

// Individual service card — its own observer so cards can stagger in as each enters view
function ServiceCard({ service, index }) {
  const [ref, inView] = useInView();
  const Icon = service.Icon;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 90}ms` : "0ms" }}
      className={`group p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#3B5BFD] dark:hover:border-blue-400 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-none transition-all duration-500 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#3B5BFD]/10 dark:bg-blue-400/10 mb-5 group-hover:bg-[#3B5BFD] dark:group-hover:bg-blue-400 transition-colors duration-300 ease-in-out">
        <Icon className="w-5 h-5 text-[#3B5BFD] dark:text-blue-400 group-hover:text-white dark:group-hover:text-slate-950 transition-colors duration-300 ease-in-out" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
        {service.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}

export default function WhatIDo() {
  const [headerRef, headerInView] = useInView();

  return (
    <section
      id="things-i-do"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-white dark:bg-slate-950 scroll-mt-16 transition-colors duration-300 ease-in-out"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={headerRef}
          className={`mb-14 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-3">
            ~/alfred-belles $ ls services/
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Things I Do
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            How I can help / what I focus on
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}   