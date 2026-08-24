import Dither from "./Dither";

const PROFILE = {
  name: "Alloubane Abderrahmane",
  role: "3rd year Comp sci student",
  tagline: "Turning coffee, code, and ideas into useful software.",
  about:
    "I'm a third-year Computer Science student who enjoys turning ideas into things people can actually use. I'm always experimenting with new technologies, building projects, and looking for opportunities to learn, improve, and create something meaningful.",
  photo: "/abdo.jpg",
  email: "alloubaneabderrahmane0@gmail.com",
  location: "Meknes, Morocco",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", url: "https://github.com/abderrahmane-alloubane" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/abderrahmane-alloubane-a39438294" },
  ],
  skills: [
    "Flutter",
    "Databases SQL/noSQL",
    "Springboot Backend development",
    "C level programming",
    "Linux based operating systems",
  ],
  projects: [
    {
      title: "MacroTrack",
      description:
        "a macro/calorie tracking app, made using flutter for the frontEnd, springboot as backend,postgresql for database and utilizing the openfoodfacts API",
      tags: ["Flutter", "Springboot", "Postgres"],
      frontendUrl: "https://github.com/abderrahmane-alloubane/MacroTrack-FrontEnd",
      backendUrl: "https://github.com/abderrahmane-alloubane/MacroTrack-Backend",
      demoUrl: "",
    },
  ],
};

const initials = PROFILE.name
  .split(" ")
  .map((word) => word[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  const target = document.getElementById(id);
  if (!target) return;
  const startY = window.scrollY;
  const targetY = target.getBoundingClientRect().top + startY - 80;
  const distance = targetY - startY;
  const duration = 800;
  const startTime = performance.now();
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-20 flex justify-center px-4">
      <nav className="glass-strong flex w-full max-w-3xl items-center justify-between rounded-full px-6 py-3">
        <a href="#home" className="text-sm font-bold tracking-wide text-white">
          {initials}
        </a>
        <ul className="hidden gap-6 text-sm text-white/70 sm:flex">
          <li>
            <a
              className="transition hover:text-white"
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
            >
              About
            </a>
          </li>
          <li>
            <a
              className="transition hover:text-white"
              href="#skills"
              onClick={(e) => scrollToSection(e, "skills")}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              className="transition hover:text-white"
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              className="transition hover:text-white"
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
            >
              Contact
            </a>
          </li>
        </ul>
        
        {/*
        <a
          href={PROFILE.resumeUrl}
          className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-white/25"
        >
          Resume
        </a>
        */}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="flex min-h-screen items-center justify-center px-4 pt-28 pb-16">
      <div className="glass w-full max-w-3xl rounded-3xl p-8 sm:p-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
          <div className="shrink-0">
            <div className="h-36 w-36 overflow-hidden rounded-full border border-white/25 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
              {PROFILE.photo ? (
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-white/10 text-4xl font-semibold text-white/60">
                  {initials}
                </div>
              )}
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-white/80">{PROFILE.role}</p>
            <p className="mt-4 max-w-md leading-relaxed text-white/65">
              {PROFILE.tagline}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-white/85"
              >
                View Projects
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white">
          About Me
        </h2>
        <div className="glass glass-hover rounded-3xl p-8">
          <p className="leading-relaxed text-white/75">{PROFILE.about}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/55">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {PROFILE.location}
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white">
          Skills
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {PROFILE.skills.map((skill) => (
            <span
              key={skill}
              className="glass glass-hover rounded-2xl px-6 py-3 text-sm font-medium text-white/85"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white">
          Projects
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {PROFILE.projects.map((project) => (
            <div
              key={project.title}
              className="glass glass-hover flex min-h-[16rem] w-full flex-col rounded-3xl p-6 sm:p-7 md:w-[calc(50%-0.75rem)]"
            >
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 grow text-sm leading-relaxed text-white/65">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-4">
                {project.frontendUrl ? (
                  <a
                    href={project.frontendUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/25"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                    Frontend
                  </a>
                ) : null}
                {project.backendUrl ? (
                  <a
                    href={project.backendUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/25"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                      <path d="M3 12a9 3 0 0 0 18 0" />
                    </svg>
                    Backend
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-white/85"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Live Demo
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 py-12 pb-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-center text-3xl font-bold tracking-tight text-white">
          Get In Touch
        </h2>
        <div className="glass rounded-3xl p-8 text-center">
          <p className="text-white/70">
            Feel free to reach out — I am always open to new opportunities and
            interesting projects.
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-white/85"
          >
            {PROFILE.email}
          </a>
          <div className="mt-8 flex justify-center gap-4">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-5 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Welcome() {
  return (
    <main className="dither-page">
      <div className="dither-bg">
        <Dither
          waveColor={[0.42, 0.26, 0.68]}
          disableAnimation={false}
          enableMouseInteraction
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
      </div>
      <div className="portfolio-content">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <footer className="pb-8 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {PROFILE.name}
        </footer>
      </div>
    </main>
  );
}
