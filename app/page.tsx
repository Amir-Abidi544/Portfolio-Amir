"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowUpRight, Check, Menu, Moon, Sun, X } from "lucide-react";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Tag } from "@/components/Tag";
import { portfolio } from "@/lib/portfolio-data";

const services = [
  {
    title: "Cloud-native systems",
    copy: "Design and automate reliable cloud environments with Kubernetes, Helm and infrastructure as code.",
    tags: ["AWS", "Azure / AKS", "Terraform", "Kubernetes"],
  },
  {
    title: "CI/CD and GitOps",
    copy: "Pipelines with quality gates, security scanning and GitOps workflows that stay maintainable as the team grows.",
    tags: ["Jenkins", "GitHub Actions", "ArgoCD", "Trivy"],
  },
  {
    title: "Landing and e-commerce sites",
    copy: "Production websites with clear UX, maps, WhatsApp contact flows, custom domains and automated Vercel deploys.",
    tags: ["Next.js", "React", "Vercel", "SEO"],
  },
];

// The deploy log in the hero: the stages Amir builds, with the tools from the experience section.
const pipeline = [
  { stage: "Build", tool: "Docker" },
  { stage: "Quality gate", tool: "SonarQube" },
  { stage: "Image scan", tool: "Trivy" },
  { stage: "Release", tool: "Helm" },
  { stage: "Deploy", tool: "Kubernetes" },
  { stage: "Sync", tool: "ArgoCD" },
];

const stats = [
  { value: "12+", label: "Freelance and personal projects" },
  { value: "2+", label: "Years in cloud and DevOps" },
  { value: "6+", label: "Certifications" },
];

const sections = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const navLinks = sections.filter((s) =>
  ["services", "projects", "experience", "skills"].includes(s.id),
);

function titleCase(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground"
      aria-label="Toggle theme"
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" strokeWidth={1.5} />
      <Moon className="h-[18px] w-[18px] dark:hidden" strokeWidth={1.5} />
    </button>
  );
}

export default function Home() {
  const { person } = portfolio;
  const displayName = person.name.trim().split(/\s+/).map(titleCase).join(" ");

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0% -55% 0%" },
    );
    ["top", ...sections.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <div className="relative min-h-full bg-background text-foreground">
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-150 ${
          scrolled || isMenuOpen
            ? "border-hairline bg-background"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
          <a
            href="#top"
            className="text-[17px] font-medium tracking-[-0.01em] text-foreground"
          >
            {displayName}
          </a>

          <div className="flex items-center gap-1">
            <ul className="mr-2 hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className={`inline-flex h-9 items-center rounded-lg px-3 text-sm transition-colors duration-150 hover:text-foreground ${
                      active === l.id ? "text-foreground" : "text-secondary"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mr-1 hidden h-9 items-center rounded-lg border border-hairline-strong px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-raised md:inline-flex"
            >
              Contact
            </a>
            <ThemeButton />
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground md:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              {isMenuOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              ) : (
                <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>

        {isMenuOpen ? (
          <div className="border-t border-hairline bg-background md:hidden">
            <ul className="mx-auto max-w-6xl px-4 py-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex h-11 items-center rounded-lg px-2 text-[15px] transition-colors duration-150 hover:bg-raised ${
                      active === s.id ? "text-foreground" : "text-secondary"
                    }`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      {/* Stage rail: the page as a pipeline, the section you are in is the running stage */}
      <nav
        aria-label="Sections"
        className="fixed top-1/2 left-8 z-40 hidden -translate-y-1/2 min-[1440px]:block"
      >
        <ol className="relative flex flex-col gap-3 before:absolute before:top-1 before:bottom-1 before:left-[3.5px] before:w-px before:bg-hairline-strong">
          {sections.map((s) => {
            const on = active === s.id;
            return (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group relative flex items-center gap-3">
                  <span
                    className={`relative h-2 w-2 rounded-full border transition-colors duration-150 ${
                      on
                        ? "border-transparent bg-accent"
                        : "border-hairline-strong bg-background group-hover:bg-muted"
                    }`}
                  />
                  <span
                    className={`font-mono text-xs transition-opacity duration-150 ${
                      on
                        ? "text-foreground opacity-100"
                        : "text-muted opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {s.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div className="hero-field" aria-hidden />
          <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-6 pt-28 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pt-24">
            <div>
              <p className="rise flex items-center gap-2 text-sm text-secondary">
                Computer Systems Engineer
                <span className="text-muted" aria-hidden>
                  ·
                </span>
                {person.location}
              </p>

              <h1 className="rise rise-1 mt-6 text-[44px] leading-[1.04] font-medium tracking-[-0.03em] text-foreground sm:text-[64px] lg:text-[72px]">
                {displayName}
              </h1>

              <p className="rise rise-2 mt-6 max-w-[36rem] text-lg leading-[30px] text-pretty text-secondary sm:text-xl">
                Automating cloud-native systems, Kubernetes platforms and delivery
                pipelines, plus production websites that ship clean
              </p>

              <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-accent px-5 text-[15px] font-medium text-accent-ink transition-[filter,transform] duration-150 hover:brightness-95 active:scale-[0.98]"
                >
                  View projects
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex h-12 items-center rounded-[10px] border border-hairline-strong bg-surface px-5 text-[15px] font-medium text-foreground transition-colors duration-150 hover:bg-raised"
                >
                  Hire me
                </a>
              </div>

              <dl className="rise rise-3 mt-14 grid max-w-[40rem] grid-cols-3 gap-6 border-t border-hairline pt-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-mono text-[28px] leading-none font-medium text-foreground tabular-nums">
                      {s.value}
                    </dd>
                    <dd className="mt-2 text-[13px] leading-5 text-secondary">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Portrait with the deploy log, the hero's moment */}
            <div className="relative mx-auto w-full max-w-[400px] lg:mr-0">
              <div className="relative aspect-[5/6] w-full overflow-hidden rounded-2xl border border-hairline bg-[#0b0b0b]">
                <Image
                  src="/Amirp.png"
                  alt={`Portrait of ${displayName}`}
                  fill
                  sizes="400px"
                  className="object-cover"
                  priority
                />
              </div>

              <figure
                aria-label="Typical delivery pipeline"
                className="mt-4 rounded-xl border border-hairline bg-surface p-4"
              >
                <figcaption className="flex items-center justify-between border-b border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary">deploy · main</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
                    <span className="live-dot" aria-hidden />
                    passing
                  </span>
                </figcaption>
                <ol className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                  {pipeline.map((p) => (
                    <li key={p.stage} className="flex items-center gap-2 text-[13px] leading-5 whitespace-nowrap">
                      <Check className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden />
                      <span className="text-foreground">{p.stage}</span>
                      <span className="ml-auto font-mono text-xs text-muted">{p.tool}</span>
                    </li>
                  ))}
                </ol>
              </figure>
            </div>
          </div>
        </section>

        <Section id="about" index={1} title="About">
          <p className="max-w-[42rem] text-lg leading-8 text-secondary">
            {person.profile}
          </p>
        </Section>

        <Section id="services" index={2} title="Services" intro="What I build for teams and businesses">
          <div>
            {services.map((s) => (
              <article
                key={s.title}
                className="grid gap-3 border-t border-hairline py-8 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.2fr] md:gap-8"
              >
                <h3 className="text-xl leading-7 font-medium text-foreground">{s.title}</h3>
                <div>
                  <p className="text-[15px] leading-6 text-secondary">{s.copy}</p>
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

        <Section id="projects" index={3} title="Projects" intro="Freelance work and personal builds">
          <div>
            {portfolio.personalProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </Section>

        <Section id="experience" index={4} title="Experience">
          <div>
            {portfolio.experience.map((e) => (
              <article
                key={`${e.org}-${e.start}`}
                className="grid gap-3 border-t border-hairline py-8 first:border-t-0 first:pt-0 md:grid-cols-[160px_1fr] md:gap-6"
              >
                <p className="font-mono text-xs leading-7 text-muted tabular-nums">
                  {e.start} – {e.end}
                </p>
                <div>
                  <h3 className="text-xl leading-7 font-medium text-foreground">{e.org}</h3>
                  <p className="mt-1 text-sm leading-5 text-muted">{e.location}</p>
                  <ul className="mt-4 max-w-2xl space-y-2 text-[15px] leading-6 text-secondary">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-[11px] h-px w-3 shrink-0 bg-hairline-strong" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" index={5} title="Skills" intro="Tools I use in production and in my own builds">
          <dl>
            {Object.entries(portfolio.skills).map(([group, items]) => (
              <div
                key={group}
                className="grid gap-3 border-t border-hairline py-5 first:border-t-0 first:pt-0 md:grid-cols-[220px_1fr] md:gap-6"
              >
                <dt className="text-[15px] leading-6 text-foreground">{group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <Tag key={skill.name}>{skill.name}</Tag>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" index={6} title="Education" intro="Degrees, certifications and languages">
          <div className="space-y-10">
            <div>
              <h3 className="text-sm text-muted">Degrees</h3>
              <ul className="mt-3">
                {portfolio.education.map((ed) => (
                  <li
                    key={ed.degree}
                    className="flex flex-col gap-1 border-t border-hairline py-4 first:border-t-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="text-[15px] leading-6 text-foreground">{ed.degree}</p>
                      <p className="text-sm leading-5 text-secondary">{ed.org}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-muted tabular-nums">{ed.years}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm text-muted">Certifications</h3>
              <ul className="mt-3">
                {portfolio.certifications.map((c) => (
                  <li
                    key={c}
                    className="border-t border-hairline py-3 text-[15px] leading-6 text-foreground first:border-t-0"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm text-muted">Languages</h3>
              <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-3">
                {portfolio.languages.map((l) => (
                  <li key={l.name} className="flex items-baseline gap-3 text-[15px] text-foreground">
                    {l.name}
                    <span className="font-mono text-xs text-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" index={7} title="Contact">
          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-10">
            <p className="max-w-xl text-[28px] leading-[1.2] font-medium tracking-[-0.01em] text-foreground">
              Need cloud delivery, a Kubernetes platform or a production website?
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-6 text-secondary">
              Send your goals and constraints. I’ll reply with a clear plan, a
              timeline and the shortest path to production.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${person.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-accent px-5 text-[15px] font-medium text-accent-ink transition-[filter,transform] duration-150 hover:brightness-95 active:scale-[0.98]"
              >
                {person.email}
              </a>
              <a
                href={`tel:${person.phone.replace(/\s+/g, "")}`}
                className="inline-flex h-11 items-center rounded-[10px] border border-hairline-strong px-5 font-mono text-sm text-foreground transition-colors duration-150 hover:bg-raised"
              >
                {person.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-hairline pt-6">
              {person.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[15px] text-secondary transition-colors duration-150 hover:text-foreground"
                >
                  {l.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-colors duration-150 group-hover:text-foreground"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </div>
          </div>
        </Section>

        <footer className="border-t border-hairline">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>
              © {new Date().getFullYear()} {displayName}
            </p>
            <p className="font-mono text-xs">Cloud · DevOps · Delivery</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
