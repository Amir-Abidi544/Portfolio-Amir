"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Tag } from "@/components/Tag";
import { portfolio } from "@/lib/portfolio-data";

const ACCENT = "#C3E41D";

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className = "", children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
Button.displayName = "Button";

interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setInView(true);
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const segments = useMemo(() => {
    return animateBy === "words" ? text.split(" ") : text.split("");
  }, [text, animateBy]);

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={`${segment}-${i}`}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.5s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

function useNameParts(name: string) {
  return useMemo(() => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { line1: "YOUR", line2: "NAME" };
    if (parts.length === 1) return { line1: parts[0]!, line2: "" };
    return { line1: parts[0]!, line2: parts.slice(1).join(" ") };
  }, [name]);
}

export default function Home() {
  const { theme, setTheme, systemTheme } = useTheme();
  const resolvedTheme = theme === "system" ? systemTheme : theme;
  const isDark = resolvedTheme !== "light";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const { line1, line2 } = useNameParts(portfolio.person.name);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const menuItems: Array<{ label: string; href: string; highlight?: boolean }> =
    [
      { label: "HOME", href: "#top", highlight: true },
      { label: "SERVICES", href: "#services" },
      { label: "PROJECTS", href: "#projects" },
      { label: "EXPERIENCE", href: "#experience" },
      { label: "EDUCATION", href: "#education" },
      { label: "CONTACT", href: "#contact" },
    ];

  return (
    <div
      className="min-h-full transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <BackgroundFX />

      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <nav className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              className="p-2 transition-colors duration-300 z-50 text-neutral-500 hover:text-black dark:hover:text-white"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              {isMenuOpen ? (
                <X className="w-8 h-8 transition-colors duration-300" strokeWidth={2} />
              ) : (
                <Menu className="w-8 h-8 transition-colors duration-300" strokeWidth={2} />
              )}
            </button>

            {isMenuOpen ? (
              <div
                ref={menuRef}
                className="absolute top-full left-0 w-[200px] md:w-[240px] border-none shadow-2xl mt-2 ml-4 p-4 rounded-lg z-[100]"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
                }}
              >
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block text-lg md:text-xl font-bold tracking-tight py-1.5 px-2 cursor-pointer transition-colors duration-300"
                    style={{
                      color: item.highlight
                        ? ACCENT
                        : isDark
                          ? "hsl(0 0% 100%)"
                          : "hsl(0 0% 10%)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = ACCENT;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = item.highlight
                        ? ACCENT
                        : isDark
                          ? "hsl(0 0% 100%)"
                          : "hsl(0 0% 10%)";
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-4xl select-none"
            style={{
              color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
              fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            aria-label="Back to top"
          >
            {portfolio.person.name.trim().slice(0, 1).toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full hover:opacity-80 transition-opacity"
            style={{
              backgroundColor: isDark ? "hsl(0 0% 15%)" : "hsl(0 0% 90%)",
            }}
            aria-label="Toggle theme"
          >
            <div
              className="absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-300"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                transform: isDark ? "translateX(2rem)" : "translateX(0)",
              }}
            />
          </button>
        </nav>
      </header>

      <main id="top" className="relative">
        <section className="relative min-h-screen flex flex-col">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
            <div className="relative text-center">
              <div>
                <BlurText
                  text={line1.toUpperCase()}
                  delay={100}
                  animateBy="letters"
                  direction="top"
                  className="font-bold text-[86px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"
                  style={{ color: ACCENT, fontFamily: "'Fira Code', monospace" }}
                />
              </div>
              {line2 ? (
                <div>
                  <BlurText
                    text={line2.toUpperCase()}
                    delay={100}
                    animateBy="letters"
                    direction="top"
                    className="font-bold text-[86px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"
                    style={{ color: ACCENT, fontFamily: "'Fira Code', monospace" }}
                  />
                </div>
              ) : null}

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative w-[65px] h-[110px] sm:w-[90px] sm:h-[152px] md:w-[110px] md:h-[185px] lg:w-[129px] lg:h-[218px] rounded-full overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-110 cursor-pointer">
                  <Image
                    src="/Amirp.png"
                    alt={`${portfolio.person.name} profile`}
                    fill
                    sizes="(max-width: 640px) 90px, (max-width: 1024px) 110px, 129px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 lg:bottom-32 xl:bottom-36 left-1/2 -translate-x-1/2 w-full px-6">
            <div className="flex justify-center">
              <BlurText
                text={portfolio.person.title}
                delay={120}
                animateBy="words"
                direction="top"
                className="text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-center transition-colors duration-300 text-neutral-500 hover:text-black dark:hover:text-white"
                style={{ fontFamily: "'Antic', sans-serif" }}
              />
            </div>
            <div className="mt-3 flex justify-center">
              <BlurText
                text={portfolio.person.profile}
                delay={12}
                animateBy="words"
                direction="bottom"
                className="max-w-3xl text-[12px] sm:text-[13px] md:text-[14px] text-center text-neutral-500/90"
              />
            </div>
          </div>

          <button
            type="button"
            className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 transition-colors duration-300"
            aria-label="Scroll down"
            onClick={() =>
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            <ChevronDown className="w-5 h-5 md:w-8 md:h-8 text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300" />
          </button>
        </section>

        <Section id="services" eyebrow="What I build" title="Services">
          <div className="grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Website
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                Landing pages
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">
                High-converting landing pages with modern UI, responsive layout,
                and fast performance.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Next.js", "React", "SEO", "Animations"].map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Commerce
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                E-commerce websites
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">
                Product pages, collections, cart flow, and a clean checkout UX
                built for conversion.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Storefront UX", "Payments", "CMS", "Performance"].map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur dark:bg-white/5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Delivery
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                Deployment & automation
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">
                CI/CD, hosting, domains, and monitoring to ship safely and keep
                things reliable.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Github Actions", "CI/CD", "Docker", "Observability", "AWS", "Azure", "Jenkins", "Vercel", "Availability"].map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm"
              style={{ backgroundColor: ACCENT, color: "black" }}
              href="#projects"
            >
              See projects
            </a>
            <a
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-white/10"
              href={`mailto:${portfolio.person.email}`}
            >
              Hire me
            </a>
          </div>
        </Section>

        <Section id="projects" eyebrow="Work" title="Personal projects & freelance">
          <div className="grid gap-5 md:grid-cols-2">
            {portfolio.personalProjects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Career" title="Internships">
          <div className="grid gap-5">
            {portfolio.experience.map((e) => (
              <article
                key={`${e.org}-${e.start}`}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {e.org}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">
                      {e.location}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                    {e.start} – {e.end}
                  </p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="Toolkit" title="Technical skills">
          <div className="grid gap-5 lg:grid-cols-2">
            {Object.entries(portfolio.skills).map(([group, items]) => (
              <div
                key={group}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
                  {group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((it) => (
                    <Tag key={it}>{it}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="education"
          eyebrow="Background"
          title="Education, certifications & languages"
        >
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-1 dark:border-white/10 dark:bg-zinc-950">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
                Education
              </h3>
              <div className="mt-4 space-y-4">
                {portfolio.education.map((ed) => (
                  <div key={ed.degree} className="text-sm">
                    <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                      {ed.degree}
                    </p>
                    <p className="text-zinc-700 dark:text-zinc-300">
                      {ed.org}
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {ed.years}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-1 dark:border-white/10 dark:bg-zinc-950">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
                Certifications
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                {portfolio.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-1 dark:border-white/10 dark:bg-zinc-950">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">
                Languages
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {portfolio.languages.map((l) => (
                  <li
                    key={l.name}
                    className="flex items-baseline justify-between"
                  >
                    <span className="font-medium text-zinc-950 dark:text-zinc-50">
                      {l.name}
                    </span>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {l.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" eyebrow="Let’s talk" title="Contact">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="sm:max-w-md">
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  Want to build a landing page or e-commerce site?
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  Send me your idea and goals. I’ll reply with a clear plan,
                  timeline, and the fastest path to production.
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Email</p>
                <a
                  className="text-base font-semibold text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-700 dark:text-zinc-50 dark:decoration-white/20 dark:hover:text-zinc-200"
                  href={`mailto:${portfolio.person.email}`}
                >
                  {portfolio.person.email}
                </a>
              </div>
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Phone</p>
                <a
                  className="text-base font-semibold text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-700 dark:text-zinc-50 dark:decoration-white/20 dark:hover:text-zinc-200"
                  href={`tel:${portfolio.person.phone.replace(/\s+/g, "")}`}
                >
                  {portfolio.person.phone}
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                {portfolio.person.links.map((l) => (
                  <a
                    key={l.href}
                    className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-50 dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <footer className="border-t border-zinc-200/70 py-10 dark:border-white/10">
          <div className="mx-auto w-full max-w-6xl px-4 text-sm text-zinc-600 sm:px-6 lg:px-8 dark:text-zinc-400">
            <p>
              © {new Date().getFullYear()} {portfolio.person.name}.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
