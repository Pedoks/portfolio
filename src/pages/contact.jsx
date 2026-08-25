import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, ExternalLink, Copy, Check, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

// Contact channels — GitHub/LinkedIn use react-icons/fa6 since lucide-react dropped brand icons
const CONTACTS = [
  {
    label: "Email",
    value: "alfredernest.belles@gmail.com",
    href: "mailto:alfredernest.belles@gmail.com",
    Icon: Mail,
  },
  {
    label: "Mobile",
    value: "+63 993 511 8937",
    href: "tel:+639935118937",
    Icon: Phone,
  },
  {
    label: "GitHub",
    value: "Pedoks",
    href: "https://github.com/Pedoks",
    Icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Alfred Belles",
    href: "https://www.linkedin.com/in/alfred-belles-90642a409/",
    Icon: FaLinkedin,
    external: true,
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

// A single contact row — clicking it opens the channel (mailto/tel/profile link),
// the copy button copies the raw value to the clipboard with a brief confirmation
function ContactRow({ contact }) {
  const [copied, setCopied] = useState(false);
  const Icon = contact.Icon;

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard permission denied — the row link itself still works
    }
  };

  return (
    <a
      href={contact.href}
      target={contact.external ? "_blank" : undefined}
      rel={contact.external ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl hover:bg-[var(--accent-bg)] transition-colors duration-300 ease-in-out"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg bg-[#3B5BFD]/10 dark:bg-blue-400/10 text-[#3B5BFD] dark:text-blue-400">
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-mono text-slate-400 dark:text-slate-500">
            {contact.label}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200 truncate">
            {contact.value}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={handleCopy}
          aria-label={`Copy ${contact.label}`}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 dark:text-slate-500 hover:text-[#3B5BFD] dark:hover:text-blue-400 hover:bg-white dark:hover:bg-slate-800 transition-colors duration-300 ease-in-out"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
        <ExternalLink className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-[#3B5BFD] dark:group-hover:text-blue-400 transition-colors duration-300 ease-in-out" />
      </div>
    </a>
  );
}

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section
      id="footer"
      className="relative py-14 sm:py-20 px-5 sm:px-8 bg-white dark:bg-slate-950 scroll-mt-16 transition-colors duration-300 ease-in-out"
    >
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ease-out ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Section header */}
        <p className="font-mono text-sm text-[#3B5BFD] dark:text-blue-400 mb-3">
          ~/alfred-belles $ cat contact.md
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
          Have an idea?{" "}
          <span className="text-[#3B5BFD] dark:text-blue-400">Let's ship it.</span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          I'm on the lookout for my next opportunity — full-time, contract,
          or a project that could use an extra developer. If that sounds
          like a fit, reach out below.
        </p>

        {/* Two-panel layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left panel — stays dark in both light and dark mode */}
          <div className="relative flex flex-col justify-between rounded-2xl bg-slate-900 border border-slate-800 p-7 sm:p-8 min-h-[280px] overflow-hidden">
            {/* Faint dot grid for texture, consistent with other sections */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none text-white"
              style={{
                backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
              aria-hidden="true"
            />

            <div className="relative">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 text-white mb-5">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-white">Open a channel</h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed max-w-sm">
                Role, freelance build, or just a technical question — whichever
                one fits, pick it below and I'll get back to you.
              </p>
            </div>

            {/* Available for work badge */}
            <div className="relative mt-8 inline-flex items-center gap-2 w-fit px-3 py-1.5 rounded-full bg-white/10">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs font-medium text-slate-200">
                Open to opportunities
              </span>
            </div>
          </div>

          {/* Right panel — contact rows */}
          <div className="rounded-2xl border border-[var(--border)] p-2 sm:p-3 flex flex-col justify-center gap-1">
            {CONTACTS.map((contact) => (
              <ContactRow key={contact.label} contact={contact} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}