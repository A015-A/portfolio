import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, Moon, Sun, Linkedin, Mail, MapPin } from "lucide-react";
import { GITHUB_PROFILE, GMAIL_URL, RESUME_URL, certifications, projects, skills, EMAIL, LINKEDIN_PROFILE } from "../data/portfolio";
import profileImg from "../assets/aswini-profile-cropped.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kotalo Aswini — Aspiring Data Scientist" },
      { name: "description", content: "Portfolio of Kotalo Aswini: data science, machine learning and AI projects." },
      { property: "og:title", content: "Kotalo Aswini — Aspiring Data Scientist" },
      { property: "og:description", content: "Data science, machine learning and AI projects by Kotalo Aswini." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["About", "Education", "Skills", "Experience", "Projects", "Certifications", "Achievements", "Contact"];

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <p className="text-sm font-medium text-accent-glow">{num}</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme") === "light";
    setLight(saved);
    document.documentElement.classList.toggle("light", saved);
  }, []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("theme", next ? "light" : "dark");
  };
  return (
    <button onClick={toggle} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="grid size-10 place-items-center rounded-lg border border-border transition hover:rotate-12 hover:border-primary hover:text-accent-glow">
      {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}

function ResumeButton({ className }: { className: string }) {
  if (RESUME_URL) {
    return <a href={RESUME_URL} download="Kotalo_Aswini_Resume.pdf" target="_blank" rel="noopener noreferrer" className={className}><Download className="size-4" /> Download Resume</a>;
  }
  return <span title="Resume will be available soon" className={`${className} cursor-not-allowed opacity-70`}><Download className="size-4" /> Resume coming soon</span>;
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="group flex items-center gap-2 font-bold">
            <img src={profileImg} alt="" className="size-8 rounded-lg object-cover object-center ring-1 ring-border transition group-hover:rotate-6" />
            Kotalo <span className="text-gradient">Aswini</span>
          </a>
          <nav className="hidden gap-6 text-sm text-muted-foreground xl:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="relative transition hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">{n}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ResumeButton className="hidden items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-primary-foreground btn-hover sm:inline-flex" />
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-40 -top-40 size-[500px] rounded-full bg-primary/20 blur-3xl" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-success" /> Available for opportunities
              </span>
              <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
                Hello, I'm<br /><span className="text-gradient">Kotalo Aswini</span> 👋
              </h1>
              <p className="mt-4 text-2xl font-semibold text-gradient">Aspiring Data Scientist</p>
              <p className="mt-4 max-w-lg text-lg text-muted-foreground">
                Passionate about transforming data into insights and building intelligent solutions through Python, Machine Learning and Artificial Intelligence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-primary-foreground btn-hover">View My Projects <ArrowUpRight className="size-4" /></a>
                <ResumeButton className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-semibold transition hover:border-primary hover:text-accent-glow" />
                <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-semibold transition hover:border-primary hover:text-accent-glow"><Github className="size-4" /> GitHub</a>
                <a href={GMAIL_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-semibold transition hover:border-primary hover:text-accent-glow"><Mail className="size-4" /> Email Me</a>
              </div>
            </div>
            <div className="relative mx-auto size-72 animate-float md:size-96">
              <div className="absolute -inset-3 rounded-full bg-brand/40 blur-2xl" />
              <div className="relative size-full overflow-hidden rounded-full border-4 border-border shadow-[0_0_120px_var(--primary)]">
                <img src={profileImg} alt="Kotalo Aswini" className="size-full object-cover object-center" />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium whitespace-nowrap">Data Science Intern</span>
            </div>
          </div>
        </section>

        <Section id="about" num="01 — About" title="About Me">
          <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
            <div className="space-y-4 text-muted-foreground">
              <p>I am a Computer Science Engineering graduate from NMIT, Bengaluru, with a strong interest in Data Science, Artificial Intelligence and Machine Learning.</p>
              <p>Currently working as a Data Science Intern at Ramana Soft, Hyderabad, gaining practical industry exposure and developing my technical and analytical skills.</p>
              <p>I enjoy learning new technologies, solving challenging problems and building practical applications.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[["8.5", "CGPA"], ["100", "10th Score"], ["97", "12th Score"], ["4", "Projects"]].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-border bg-card card-hover p-5 text-center">
                  <p className="text-3xl font-bold text-gradient">{v}</p>
                  <p className="text-sm text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="education" num="02 — Education" title="Education Timeline">
          <ol className="space-y-6 border-l border-border pl-6">
            {[
              ["2026", "B.E. — Computer Science Engineering", "Nitte Meenakshi Institute of Technology (NMIT), Bengaluru", "CGPA: 8.5"],
              ["2022", "12th Standard (Senior Secondary)", "", "Percentage: 97%"],
              ["2020", "10th Standard (Secondary)", "", "Percentage: 100%"],
            ].map(([y, t, s, g]) => (
              <li key={t}>
                <p className="text-sm text-accent-glow">{y}</p>
                <h3 className="text-lg font-semibold">{t}</h3>
                {s && <p className="text-muted-foreground">{s}</p>}
                <p className="text-sm text-muted-foreground">{g}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" num="03 — Skills" title="Technical Skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group} className="rounded-xl border border-border bg-card card-hover p-6">
                <h3 className="font-semibold">{s.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => <span key={i} className="rounded-full bg-secondary px-3 py-1 text-sm chip-hover">{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" num="04 — Experience" title="Work Experience">
          <div className="rounded-xl border border-border bg-card card-hover p-6">
            <h3 className="text-xl font-semibold">Data Science Intern</h3>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <p className="text-muted-foreground">Ramana Soft, Hyderabad</p>
              <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success"><span className="size-2 animate-pulse rounded-full bg-success" /> Ongoing</span>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Working on real-world data science projects involving data cleaning, exploration and model building.</li>
              <li>Applying Python, Pandas and Scikit-learn to analyze datasets and generate business insights.</li>
              <li>Collaborating with engineering teams to deploy and document analytical workflows.</li>
              <li>Strengthening feature engineering, visualization and statistical analysis skills.</li>
            </ul>
          </div>
        </Section>

        <Section id="projects" num="05 — Projects" title="Featured Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <a key={p.title} href={p.repo} target="_blank" rel="noreferrer"
                className="group rounded-xl border border-border bg-card card-hover p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground group-hover:text-accent-glow" />
                </div>
                <p className="mt-3 text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs chip-hover">{t}</span>)}
                </div>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-glow"><Github className="size-4" /> View on GitHub</p>
              </a>
            ))}
          </div>
        </Section>

        <Section id="certifications" num="06 — Certifications" title="Certifications & Courses">
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => {
              const body = (<><p className="font-semibold">{c.title}</p><p className="text-sm text-muted-foreground">{c.by}</p></>);
              return c.url
                ? <a key={c.title} href={c.url} target="_blank" rel="noreferrer" className="rounded-xl border border-border bg-card card-hover p-5">{body}</a>
                : <div key={c.title} className="rounded-xl border border-border bg-card card-hover p-5">{body}</div>;
            })}
          </div>
        </Section>

        <Section id="achievements" num="07 — Achievements" title="My Achievements">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Ranked 19th on Unstop", "Placed 19th in a UI/UX Design Competition on the Unstop platform."],
              ["NSS Coordinator & Active Member", "Organized blood donation drives, Swachh Bharat missions and walkathons."],
              ["Consistent 8+ CGPA", "Maintained an 8+ CGPA throughout the academic tenure."],
            ].map(([t, d], i) => (
              <div key={t} className="rounded-xl border border-border bg-card card-hover p-6">
                <p className="text-sm text-accent-glow">#0{i + 1}</p>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" num="08 — Contact" title="Get In Touch">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href={GMAIL_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border bg-card card-hover p-5"><Mail className="size-5 shrink-0 text-accent-glow" /><span className="min-w-0 truncate">{EMAIL}</span></a>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-card card-hover p-5"><MapPin className="size-5 text-accent-glow" /> Hyderabad, India</div>
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border bg-card card-hover p-5"><Github className="size-5 text-accent-glow" /> GitHub</a>
            <a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-border bg-card card-hover p-5"><Linkedin className="size-5 text-accent-glow" /> LinkedIn</a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Kotalo Aswini</footer>
    </div>
  );
}
