import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Award, Download, ExternalLink, GraduationCap, Github, Linkedin, Mail, MapPin, Menu, Moon, Phone, Sun, Trophy, X, Briefcase } from "lucide-react";
import { profile, skills, projects, experience, education, certifications, achievements } from "./data";

const nav = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["experience", "Experience"], ["education", "Education"], ["achievements", "Achievements"], ["contact", "Contact"]];

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none";
const primary = `${btn} bg-accent text-white shadow-lg shadow-accent/30 hover:shadow-accent/50`;
const outline = `${btn} border border-line bg-card hover:border-accent hover:text-accent`;
const card = "rounded-2xl border border-line bg-card p-6 transition duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10";

function Section({ id, title, kicker, children, soft }: { id: string; title: string; kicker: string; children: ReactNode; soft?: boolean }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${soft ? "bg-soft" : ""}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">{kicker}</p>
          <h2 className="font-display mt-2 text-3xl font-extrabold md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Timeline({ items }: { items: { title: string; org: string; date: string; detail?: string }[] }) {
  return (
    <ol className="reveal relative ml-3 border-l-2 border-line">
      {items.map((it) => (
        <li key={it.title} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-canvas bg-accent ring-2 ring-accent/30" />
          <div className={card}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold">{it.title}</h3>
              {it.date && <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">{it.date}</span>}
            </div>
            <p className="mt-1 text-muted">{it.org}</p>
            {it.detail && <p className="mt-1 text-sm text-muted">{it.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  };

  const field = "w-full rounded-xl border border-line bg-canvas px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "border-b border-line bg-canvas/85 backdrop-blur-lg" : ""}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-extrabold">Nishtha<span className="text-accent">.</span></a>
          <ul className="hidden items-center gap-7 lg:flex">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="text-sm font-medium text-muted transition hover:text-accent">{label}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button aria-label="Toggle dark mode" onClick={() => setDark(!dark)} className="rounded-full border border-line bg-card p-2.5 transition hover:border-accent hover:text-accent">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-full border border-line bg-card p-2.5 lg:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        {open && (
          <ul className="flex flex-col gap-1 px-6 pb-4 lg:hidden">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium hover:bg-soft hover:text-accent">{label}</a></li>
            ))}
          </ul>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent2/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
            <div className="order-2 md:order-1">
              <p className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">{profile.role}</p>
              <h1 className="font-display text-5xl leading-[1.05] font-extrabold md:text-7xl">
                Hi, I'm <span className="grad-text">{profile.name}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">{profile.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={profile.resume} download className={primary}><Download size={18} /> Download Resume</a>
                <a href="#contact" className={outline}><Mail size={18} /> Contact Me</a>
              </div>
              <div className="mt-8 flex gap-3">
                <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-card p-3 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"><Linkedin size={20} /></a>
                <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-card p-3 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"><Github size={20} /></a>
              </div>
            </div>
            <div className="order-1 mx-auto md:order-2">
              <div className="relative">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-gradient-to-br from-accent to-accent2 opacity-80" />
                <img src={profile.photo} alt={profile.name} className="relative h-80 w-64 rounded-[2rem] object-cover object-top shadow-2xl md:h-[28rem] md:w-80" />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" kicker="Get to know me" title="About Me" soft>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.5fr]">
            <img src={profile.photo} alt={profile.name} className="reveal mx-auto h-80 w-72 rounded-3xl object-cover object-top shadow-xl md:h-96 md:w-full md:max-w-sm" />
            <div className="reveal space-y-4 text-lg text-muted">
              {profile.about.map((p) => <p key={p}>{p}</p>)}
              <p className="flex items-center gap-2 pt-2 text-ink"><MapPin size={18} className="text-accent" /> {profile.location}</p>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" kicker="What I work with" title="Skills">
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.title} className={`reveal ${card}`}>
                <h3 className="font-display mb-4 text-xl font-bold">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-full border border-line bg-soft px-3.5 py-1.5 text-sm font-medium transition hover:border-accent hover:bg-accent hover:text-white">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" kicker="Things I've built" title="Projects" soft>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className={`reveal flex flex-col ${card}`}>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-3 flex-1 text-muted">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => <span key={t} className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">{t}</span>)}
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" className={`${outline} mt-5 !py-2.5 text-sm`}>View Project <ExternalLink size={15} /></a>
              </article>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" kicker="Training & internships" title="Experience">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-accent"><Briefcase size={20} /></div>
            <Timeline items={experience} />
          </div>
        </Section>

        {/* Education */}
        <Section id="education" kicker="My academic path" title="Education" soft>
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex items-center gap-2 text-accent"><GraduationCap size={22} /></div>
            <Timeline items={education} />
          </div>
        </Section>

        {/* Certifications & achievements */}
        <Section id="achievements" kicker="Beyond the classroom" title="Certifications & Achievements">
          <div className="grid gap-6 md:grid-cols-2">
            <div className={`reveal ${card}`}>
              <h3 className="font-display mb-4 flex items-center gap-2 text-xl font-bold"><Award className="text-accent" /> Certifications & Courses</h3>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3 last:border-0 last:pb-0">
                    <span>{c.title}</span>{c.date && <span className="text-sm text-muted">{c.date}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`reveal ${card}`}>
              <h3 className="font-display mb-4 flex items-center gap-2 text-xl font-bold"><Trophy className="text-accent" /> Achievements & Leadership</h3>
              <ul className="space-y-3">
                {achievements.map((a) => (
                  <li key={a} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" kicker="Let's talk" title="Contact Me" soft>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="reveal space-y-4">
              <p className="text-lg text-muted">I'm open to learning opportunities and real-world development projects. Reach out — I'd love to hear from you.</p>
              {[
                [Mail, profile.email, `mailto:${profile.email}`],
                [Phone, profile.phone, `tel:${profile.phone.replace(/\s/g, "")}`],
                [Linkedin, "LinkedIn", profile.linkedin],
                [Github, "GitHub", profile.github],
              ].map(([Icon, label, href]) => {
                const I = Icon as typeof Mail;
                return (
                  <a key={label as string} href={href as string} target={(href as string).startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`${card} flex items-center gap-4 !p-4`}>
                    <span className="rounded-xl bg-accent/10 p-3 text-accent"><I size={20} /></span>
                    <span className="font-medium break-all">{label as string}</span>
                  </a>
                );
              })}
            </div>
            <form onSubmit={send} className={`reveal space-y-4 ${card} hover:translate-y-0`}>
              <div><label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name</label><input id="name" name="name" required className={field} /></div>
              <div><label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label><input id="email" name="email" type="email" required className={field} /></div>
              <div><label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label><textarea id="message" name="message" rows={5} required className={field} /></div>
              <button type="submit" className={`${primary} w-full`}>Send Message</button>
            </form>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </>
  );
}
