"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Cursor } from "@/components/Cursor";
import { Magnetic } from "@/components/Magnetic";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Tag } from "@/components/Tag";
import { BackgroundMotion } from "@/components/BackgroundMotion";
import { portfolio } from "@/lib/portfolio-data";

const ACCENT = "#C3E41D";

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

const services = [
  {
    n: "01",
    label: "Cloud platforms",
    title: "Cloud-native systems",
    copy: "Design and automate reliable cloud environments with Kubernetes, Helm, and infrastructure as code.",
    tags: ["AWS", "Azure / AKS", "Terraform", "Kubernetes"],
  },
  {
    n: "02",
    label: "Delivery",
    title: "CI/CD & GitOps",
    copy: "Ship faster with pipelines, quality gates, security scanning, and GitOps workflows that stay maintainable.",
    tags: ["Jenkins", "GitHub Actions", "ArgoCD", "Trivy"],
  },
  {
    n: "03",
    label: "Web products",
    title: "Landing & e-commerce sites",
    copy: "Production websites with clean UX, maps, WhatsApp flows, custom domains, and automated Vercel deploys.",
    tags: ["Next.js", "React", "Vercel", "SEO"],
  },
];

export default function Home() {
  const { theme, setTheme, systemTheme } = useTheme();
  const resolvedTheme = theme === "system" ? systemTheme : theme;
  const isDark = resolvedTheme !== "light";

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxPos, setParallaxPos] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState<string>("#top");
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / winHeight) * 100;
      setScrollProgress(Math.max(0, Math.min(100, scrolled)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setParallaxPos({ x, y });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const ids = ["top", "services", "projects", "experience", "skills", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.25, rootMargin: "-10% 0% -60% 0%" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const menuItems: Array<{ label: string; href: string; highlight?: boolean }> =
    [
      { label: "HOME", href: "#top", highlight: true },
      { label: "ABOUT", href: "#about" },
      { label: "SERVICES", href: "#services" },
      { label: "PROJECTS", href: "#projects" },
      { label: "EXPERIENCE", href: "#experience" },
      { label: "EDUCATION", href: "#education" },
      { label: "CONTACT", href: "#contact" },
    ];

  return (
    <div className="site-shell min-h-full text-[var(--foreground)] transition-colors">
      <BackgroundMotion />
      <BackgroundFX />
      <Cursor />
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <header
        className={`sheet-header fixed top-0 right-0 left-0 z-50 px-5 py-4 sm:px-6 ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <nav className="mx-auto flex max-w-screen-2xl items-center justify-between">
          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              className="z-50 p-2 text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              {isMenuOpen ? (
                <X className="h-7 w-7" strokeWidth={2} />
              ) : (
                <Menu className="h-7 w-7" strokeWidth={2} />
              )}
            </button>

            {isMenuOpen ? (
              <div
                ref={menuRef}
                className="sheet-panel absolute top-full left-0 z-[100] mt-2 w-[210px] p-3 md:w-[240px]"
              >
                {menuItems.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`block cursor-pointer px-2 py-1.5 font-display text-lg font-semibold tracking-tight transition-colors duration-300 md:text-xl border-b-2 border-transparent pb-1 ${
                        isActive
                          ? "text-[var(--accent)] border-[var(--accent)]"
                          : "text-[var(--foreground)] hover:text-[var(--accent)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display cursor-pointer border-none bg-transparent p-0 text-2xl font-bold tracking-tight text-[var(--foreground)] select-none sm:text-3xl"
            aria-label="Back to top"
          >
            <span className="text-[var(--accent)]">
              {line1.trim().slice(0, 1).toUpperCase()}
            </span>
            <span className="ml-1 hidden text-sm font-medium tracking-[0.18em] text-[var(--muted)] uppercase sm:inline">
              {line2}
            </span>
          </button>

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={toggleTheme}
              className="relative h-8 w-14 border border-[var(--panel-border)] bg-transparent transition-colors hover:border-[var(--accent)]"
              aria-label="Toggle theme"
            >
              <div
                className={`absolute top-1.5 h-4 w-4 bg-[var(--foreground)] transition-transform duration-300 ${
                  isDark ? "translate-x-8" : "translate-x-1.5"
                }`}
              />
            </button>
          </Magnetic>
        </nav>
      </header>

      <main id="top" className="relative">
        <section className="relative flex min-h-screen flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="font-mono-accent mb-5 text-[11px] font-medium tracking-[0.3em] text-[var(--muted)] uppercase">
                {portfolio.person.title}
              </p>

              <div className="relative">
                <h1
                  className="font-display text-[clamp(3rem,10vw,6rem)] font-extrabold leading-none tracking-[-0.03em] uppercase text-[var(--accent)]"
                >
                  {line1.toUpperCase()}
                </h1>
                {line2 ? (
                  <h1
                    className="font-display text-[clamp(3rem,10vw,6rem)] font-extrabold leading-none tracking-[-0.03em] uppercase text-[var(--foreground)]"
                  >
                    {line2.toUpperCase()}
                  </h1>
                ) : null}
              </div>

              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--foreground)]/95 sm:text-lg">
                {portfolio.person.tagline}
              </p>

              <div className="mt-10 flex flex-wrap gap-8 text-sm">
                <div className="flex flex-col gap-1">
                  <span className="stat-wrap">
                    <span className="stat-number font-display text-xl font-extrabold text-[var(--accent)]">+12</span>
                    <span className="text-[var(--muted)]">Projects</span>
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    Freelance & personal
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="stat-wrap">
                    <span className="stat-number font-display text-xl font-extrabold text-[var(--accent)]">+2</span>
                    <span className="text-[var(--muted)]">Years</span>
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    Cloud & DevOps experience
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="stat-wrap">
                    <span className="stat-number font-display text-xl font-extrabold text-[var(--accent)]">+6</span>
                    <span className="text-[var(--muted)]">Certs</span>
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    Cloud, Kubernetes, Security
                  </p>
                </div>
              </div>

              <div className="hero-cta mt-8 flex flex-wrap gap-3">
                <Magnetic strength={0.35}>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-transparent hover:text-[var(--accent)]"
                  >
                    View work
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.35}>
                  <a
                    href={`mailto:${portfolio.person.email}`}
                    className="inline-flex items-center gap-2 border border-[var(--panel-border)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Hire me
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm lg:max-w-none parallax-wrap">
              <div className="parallax-img corner-frame relative aspect-[4/5] w-full overflow-hidden border border-[var(--panel-border)]" style={{ transform: `translate3d(${parallaxPos.x}px, ${parallaxPos.y}px, 0)` }}>
                <Image
                  src="/Amirp.png"
                  alt={`${portfolio.person.name} profile`}
                  fill
                  sizes="(max-width: 1024px) 360px, 420px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            aria-label="Scroll down"
            onClick={() =>
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            <ChevronDown className="h-6 w-6 md:h-7 md:w-7" />
          </button>
        </section>

        <Section id="about" eyebrow="About Me" title="About" delay={0} titleVariant="section">
          <div className="max-w-3xl text-sm leading-8 text-[var(--foreground)]/90 sm:text-base">
            {portfolio.person.profile}
          </div>
        </Section>

        <Section id="services" eyebrow="What I build" title="Services" delay={1} titleVariant="section">
          <div className="space-y-0">
            {services.map((s) => (
              <article
                key={s.n}
                className="grid gap-4 border-t border-[var(--panel-border)] py-8 first:border-t-0 first:pt-0 md:grid-cols-[5rem_1fr]"
              >
                <p className="font-mono-accent text-sm text-[var(--accent)]">
                  {s.n}
                </p>
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
                    {s.label}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--foreground)]/90">
                    {s.copy}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Work" title="Projects & freelance" delay={2} titleVariant="project">
          <div>
            {portfolio.personalProjects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Career" title="Experience" delay={3} titleVariant="experience">
          <div className="space-y-0">
            {portfolio.experience.map((e, i) => (
              <article
                key={`${e.org}-${e.start}`}
                className="index-row group border-t border-[var(--panel-border)] py-8 first:border-t-0 first:pt-2"
              >
                <div className="grid gap-6 lg:grid-cols-[7rem_1fr] lg:gap-8">
                  <div className="flex items-baseline gap-3 lg:flex-col lg:items-start">
                    <span className="font-mono-accent text-sm font-medium text-[var(--accent)] tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono-accent text-xs tracking-wide text-[var(--muted)]">
                      {e.start} – {e.end}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-tight transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                      {e.org}
                    </h3>
                    <p className="mt-0.5 font-mono-accent text-[11px] uppercase tracking-[0.25em] text-[var(--muted)]">
                      {e.location}
                    </p>
                    <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-7 text-[var(--muted)]">
                      {e.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden />
                          <span className="text-[var(--foreground)]/90">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="Toolkit" title="Technical skills" delay={4} titleVariant="section">
          <div className="space-y-8">
            {Object.entries(portfolio.skills).map(([group, items]) => (
              <div key={group}>
                <div className="flex items-baseline justify-between gap-3 mb-3">
                  <h3 className="font-mono-accent text-xs font-medium tracking-[0.22em] text-[var(--muted)] uppercase">
                    {group}
                  </h3>
                  <span className="font-mono-accent text-xs text-[var(--muted)] tabular-nums">
                    {items.length} tools
                  </span>
                </div>
                <div className="space-y-3">
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="skill-row group relative"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span className="font-medium text-[var(--foreground)]">
                          {skill.name}
                        </span>
                        <span
                          className="font-mono-accent text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--muted)] tabular-nums"
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div className="bar-3d h-1 w-full bg-[var(--panel-border)] overflow-hidden">
                        <span
                          className="h-full bg-[var(--accent)] block reveal-draft"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Background" title="Education, certifications & languages" delay={5} titleVariant="section">
          <div className="space-y-0">
            {[
              {
                n: "01",
                label: "Education",
                items: portfolio.education.map((ed, i) => ({
                  title: ed.degree,
                  meta: ed.org,
                  meta2: ed.years,
                })),
              },
              {
                n: "02",
                label: "Certifications",
                items: portfolio.certifications.map((c) => ({
                  title: c,
                  meta: "",
                })),
              },
              {
                n: "03",
                label: "Languages",
                items: portfolio.languages.map((l) => ({
                  title: l.name,
                  meta: l.level,
                })),
              },
            ].map((section) => (
              <article key={section.n} className="index-row group border-t border-[var(--panel-border)] py-8 first:border-t-0 first:pt-2">
                <div className="flex items-baseline gap-3 lg:flex-col lg:items-start gap-4">
                  <span className="font-mono-accent text-sm font-medium text-[var(--accent)] tabular-nums">
                    {section.n}
                  </span>
                  <div>
                    <h3 className="font-mono-accent text-xs font-medium tracking-[0.3em] text-[var(--muted)] uppercase">
                      {section.label}
                    </h3>
                    <ul className="mt-4 max-w-2xl space-y-3 text-sm leading-7">
                      {section.items.map((item, j) => (
                        <li key={j} className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2">
                          <span className="font-medium text-[var(--foreground)]">{item.title}</span>
                          {item.meta ? (
                            <span className="font-mono-accent text-xs text-[var(--muted)] tabular-nums">
                              {item.meta}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Let’s talk" title="Contact" delay={6} titleVariant="section">
          <div className="sheet-panel overflow-hidden p-8 sm:p-12 border-[var(--panel-border)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
              <div className="max-w-xl">
                <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl uppercase">
                  Want cloud delivery, Kubernetes, or a production website?
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Send your goals and constraints. I’ll reply with a clear plan,
                  timeline, and the fastest path to production.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
                <div>
                  <p className="font-mono-accent text-[10px] tracking-[0.22em] text-[var(--muted)] uppercase">
                    Email
                  </p>
                  <a
                    className="mt-1 block text-base font-semibold underline decoration-[var(--accent)] underline-offset-4"
                    href={`mailto:${portfolio.person.email}`}
                  >
                    {portfolio.person.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono-accent text-[10px] tracking-[0.22em] text-[var(--muted)] uppercase">
                    Phone
                  </p>
                  <a
                    className="mt-1 block text-base font-semibold underline decoration-[var(--accent)] underline-offset-4"
                    href={`tel:${portfolio.person.phone.replace(/\s+/g, "")}`}
                  >
                    {portfolio.person.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--panel-border)] pt-6">
              {portfolio.person.links.map((l) => (
                <a
                  key={l.href}
                  className="inline-flex items-center gap-2 border border-[var(--panel-border)] bg-transparent px-4 py-2 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </Section>

        <footer className="border-t border-[var(--panel-border)] py-10">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 text-sm text-[var(--muted)]">
              <p>
                © {new Date().getFullYear()} {portfolio.person.name}.
              </p>
              <div className="signature-stamp">
                <svg viewBox="0 0 24 24" width="24" height="24">
                  <text x="50%" y="60%" dominantBaseline="middle" textAnchor="middle">
                    LABIDI
                  </text>
                  <text x="50%" y="85%" dominantBaseline="middle" textAnchor="middle">
                    ENG
                  </text>
                </svg>
              </div>
            </div>
            <p className="font-mono-accent text-xs tracking-[0.18em] uppercase">
              Cloud · DevOps · Delivery
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

