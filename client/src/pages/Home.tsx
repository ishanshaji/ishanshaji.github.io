import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CloudUpload,
  Code2,
  Copy,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const EMAIL_ADDRESS = "ishanccj@gmail.com";
const EMAIL_HREF = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Hello Ishan — let's build something")}&body=${encodeURIComponent("Hi Ishan,\n\n")}`;

const projects: Array<{
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  repo: string;
  live?: string;
  tone: string;
}> = [
  {
    number: "01",
    title: "prompt-fs",
    eyebrow: "Developer tool / Chrome side panel",
    description:
      "A zero-dependency Chrome side panel connecting Claude, ChatGPT, Gemini, AI Studio, and DeepSeek to local folders. Review diffs, apply SEARCH/REPLACE edits, and undo safely.",
    tags: ["JavaScript", "Chrome Extension", "AI workflow"],
    repo: "https://github.com/ishanshaji/prompt-fs",
    tone: "lime",
  },
  {
    number: "02",
    title: "CartBatch",
    eyebrow: "Campus commerce / Live build",
    description:
      "A campus ordering app that combines Instamart and Blinkit orders so students can reach the minimum together, split shared fees, and collect on campus.",
    tags: ["Node.js", "Supabase", "Netlify"],
    repo: "https://github.com/ishanshaji/cartbatch",
    live: "https://cartbatch-x4au.netlify.app/",
    tone: "peach",
  },
  {
    number: "03",
    title: "Haunt Me Later",
    eyebrow: "Kiroween 2026 / Costume Contest",
    description:
      "A spooky reminder app where every task is a ghost that grows angrier the longer you put it off. Built with Kiro for Kiroween 2026.",
    tags: ["PWA", "Kiro", "JavaScript"],
    repo: "https://github.com/ishanshaji/hauntmelater",
    tone: "sky",
  },
];

const tools = [
  { label: "Python", type: "Development", featured: true },
  { label: "JavaScript", type: "Development" },
  { label: "C Programming", type: "Development" },
  { label: "Lua", type: "Development" },
  { label: "AI APIs", type: "AI & automation" },
  { label: "LLM integrations", type: "AI & automation" },
  { label: "Google AI Studio", type: "AI & automation" },
  { label: "GitHub", type: "Tools & systems" },
  { label: "Docker", type: "Tools & systems" },
  { label: "Linux / WSL", type: "Tools & systems" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/ishanshaji", icon: Github, note: "Explore the code" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ishan-shaji-952963428/", icon: Linkedin, note: "Let's connect" },
  { label: "Discord", href: "https://discord.com/users/907549983681703947", icon: ChevronRight, note: "Say hello" },
  { label: "Email", href: EMAIL_HREF, icon: Mail, note: EMAIL_ADDRESS },
];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <motion.article
      className={`project-card project-card--${project.tone}`}
      initial={{ opacity: 0, y: 80, rotateX: 12, rotateY: index % 2 === 0 ? -4 : 4 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay: index * 0.11, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
    >
      <div className="project-card__topline">
        <span className="mono project-card__number">{project.number}</span>
        <span className="project-card__eyebrow">{project.eyebrow}</span>
        <span className={`project-card__signal ${project.live ? "project-card__signal--live" : ""}`}><span />{project.live ? "Live build" : "Public repo"}</span>
        <a className="project-card__arrow" href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}>
          <ArrowUpRight size={20} strokeWidth={1.8} />
        </a>
      </div>
      <div className="project-card__body">
        <div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
        <div className="project-card__bottom">
          <div className="tag-list">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
            View repository <ArrowUpRight size={14} />
          </a>
          {project.live && <a className="text-link text-link--live" href={project.live} target="_blank" rel="noreferrer">
            Live build <ArrowUpRight size={14} />
          </a>}
        </div>
      </div>
    </motion.article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 });
  const heroProgress = useScroll({ target: heroRef, offset: ["start start", "end start"] }).scrollYProgress;
  const heroRotateX = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 18]);
  const heroRotateY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : -9]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, reduceMotion ? 1 : 0.9]);
  const heroY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 150]);
  const orbitY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : -110]);
  const orbitRotate = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 24]);
  const frontPlaneY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 80]);

  useEffect(() => {
    document.body.classList.add("is-loading");
    let progress = 0;
    const timer = window.setInterval(() => {
      progress = Math.min(100, progress + (progress < 72 ? 5 : 2));
      setLoadProgress(progress);
      if (progress >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          document.body.classList.remove("is-loading");
          setLoading(false);
        }, 260);
      }
    }, 38);
    return () => {
      window.clearInterval(timer);
      document.body.classList.remove("is-loading");
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const movePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", movePointer, { passive: true });
    return () => window.removeEventListener("pointermove", movePointer);
  }, [reduceMotion]);

  const openEmail = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.href = EMAIL_HREF;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = EMAIL_HREF;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <div className="cursor-glow" aria-hidden="true" />
      <AnimatePresence>
        {loading && <motion.div className="page-loader" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <div className="page-loader__grid" />
          <div className="page-loader__top"><span className="mono">ISHAN SHAJI / PORTFOLIO</span><span className="loader-live"><span className="status-dot" /> SYSTEM ONLINE</span></div>
          <div className="page-loader__center">
            <span className="page-loader__mark">i<span>.</span>s</span>
            <p className="mono">INITIALIZING / FIELD NOTES 001</p>
            <h2>Loading the<br /><em>next idea.</em></h2>
          </div>
          <div className="page-loader__bottom"><span className="loader-percent mono">{String(loadProgress).padStart(3, "0")}%</span><div className="loader-track"><motion.div className="loader-track__fill" style={{ scaleX: loadProgress / 100 }} /></div><span className="mono">BHOPAL, INDIA · 2026</span></div>
        </motion.div>}
      </AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} aria-hidden="true" />
      <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`}>
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Ishan Shaji home">
          <span className="wordmark__mark">i<span>.</span>s</span>
          <span className="wordmark__meta">portfolio / 26</span>
        </a>
        <div className="nav-links">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>
        <a className="nav-status" href={EMAIL_HREF} onClick={openEmail}>
          <span className="status-dot" />
          Open to good ideas
        </a>
        <button className="nav-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <section className="hero" id="top" ref={heroRef}>
        <div className="hero__side-label mono">23.2599° N<br />77.4126° E</div>
        <motion.div className="hero__visual" aria-hidden="true" style={{ rotateX: heroRotateX, rotateY: heroRotateY, scale: heroScale, y: heroY, transformPerspective: 1100 }}>
          <motion.div className="hero__visual-plane hero__visual-plane--back" style={{ y: orbitY, rotate: orbitRotate }} />
          <motion.div className="hero__sun" style={{ y: orbitY }} />
          <motion.div className="hero__orbit hero__orbit--one" style={{ y: orbitY, rotate: orbitRotate }} />
          <motion.div className="hero__orbit hero__orbit--two" style={{ y: orbitY, rotate: orbitRotate }} />
          <motion.div className="hero__visual-plane hero__visual-plane--front" style={{ y: frontPlaneY }} />
          <span className="hero__visual-label">field notes / 001</span>
          <span className="hero__visual-cross hero__visual-cross--one">+</span>
          <span className="hero__visual-cross hero__visual-cross--two">+</span>
        </motion.div>
        <motion.div className="hero__content" style={{ y: frontPlaneY }}>
          <p className="eyebrow"><span className="eyebrow__rule" /> Developer by curiosity. Builder by choice.</p>
          <h1>Building things at the <em>intersection</em> of AI &amp; software.</h1>
          <div className="hero__lower">
            <p className="hero__intro">I’m Ishan, a Computer Science student and developer exploring AI, software engineering, and creative technology. I enjoy turning ideas into useful digital products.</p>
            <div className="hero__actions">
              <a className="button button--dark" href="#work">Explore the work <ArrowDown size={16} /></a>
              <a className="button button--text" href={EMAIL_HREF} onClick={openEmail}>Let’s talk <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </motion.div>
        <div className="hero__footer">
          <div className="hero__facts">
            <span>Based in <strong>Bhopal, India</strong></span>
            <span><span className="status-dot status-dot--small" /> Currently learning, experimenting, connecting the dots</span>
          </div>
          <a className="scroll-cue" href="#work"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </div>
      </section>

      <section className="marquee-strip" aria-label="Areas of interest">
        <div className="marquee-strip__track">
          <span>Artificial intelligence</span><b>✳</b><span>Thoughtful software</span><b>✳</b><span>Creative technology</span><b>✳</b><span>Useful connections</span><b>✳</b><span>Artificial intelligence</span><b>✳</b>
        </div>
      </section>

      <section className="section work-section" id="work">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 55, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <p className="section-index mono">01 / Selected work</p>
          <div>
            <h2>Ideas, turned into<br /><span>something tangible.</span></h2>
            <p className="section-copy">A collection of things I’m building, and ideas I’m curious enough to pursue.</p>
          </div>
        </motion.div>
        <div className="work-layout">
          <motion.div className="terminal-card" initial={{ opacity: 0, x: -55, rotateY: -14 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}>
            <div className="terminal-card__bar"><span /><span /><span /><small>workspace / main.js</small></div>
            <div className="terminal-card__code mono">
              <p><i>01</i> <b>const</b> idea = &#123;</p>
              <p><i>02</i> &nbsp; context: <em>'your code'</em>,</p>
              <p><i>03</i> &nbsp; possibilities: <strong>Infinity</strong></p>
              <p><i>04</i> &#125;;</p>
              <p><i>05</i></p>
              <p><i>06</i> <b>await</b> build(idea);</p>
            </div>
            <div className="terminal-card__footer"><span>main* · JavaScript · UTF-8</span><ArrowUpRight size={15} /></div>
          </motion.div>
          <div className="projects-list">
            {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
          </div>
        </div>
        <div className="section-end-link"><span>Good things start with curiosity.</span><a href="https://github.com/ishanshaji" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="section about-section" id="about">
        <motion.div className="section-heading section-heading--about" initial={{ opacity: 0, y: 55, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <p className="section-index mono">02 / The person behind the code</p>
          <div>
            <h2>A curious mind.<br /><span>A builder’s instinct.</span></h2>
          </div>
        </motion.div>
        <div className="about-grid">
          <motion.div className="about-portrait" aria-hidden="true" initial={{ opacity: 0, x: -60, rotateY: -18, rotateX: 8 }} whileInView={{ opacity: 1, x: 0, rotateY: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}>
            <div className="about-portrait__ring about-portrait__ring--one" />
            <div className="about-portrait__ring about-portrait__ring--two" />
            <div className="about-portrait__label mono">ISHAN<br />SHAJI</div>
            <div className="about-portrait__number">01</div>
          </motion.div>
          <motion.div className="about-copy" initial={{ opacity: 0, x: 50, rotateY: 12 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
            <p className="about-lede">Hey, I’m Ishan — a first-year Computer Science undergraduate at MANIT Bhopal.</p>
            <p>I’m drawn to the point where an interesting idea becomes something you can actually use. Right now, that means exploring artificial intelligence, writing software, and learning by building.</p>
            <p>From LLM applications and Python experiments to developer tools, automation, and game development, I follow my curiosity. I’m early in the journey, and that’s what makes it exciting.</p>
            <div className="currently-card"><span className="mono">CURRENTLY</span><strong>Learning. Experimenting.<br />Connecting the dots.</strong><ArrowUpRight size={18} /></div>
          </motion.div>
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 55, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <p className="section-index mono">03 / My toolkit</p>
          <div>
            <h2>The tools behind<br /><span>the possibilities.</span></h2>
            <p className="section-copy">Technologies I work with and explore. Always a work in progress.</p>
          </div>
        </motion.div>
        <div className="stack-layout">
          <motion.div className="tool-feature" initial={{ opacity: 0, x: -55, rotateY: -14 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}>
            <div className="tool-feature__mark">PY</div>
            <div><span className="mono">IN THE TOOLKIT</span><h3>Python</h3><p>A language I explore for scripting, automation, and AI experiments.</p></div>
            <span className="tool-feature__type">Development</span>
          </motion.div>
          <div className="tool-grid">
            {tools.slice(1).map((tool, index) => <div className="tool-chip" key={tool.label}><span className="tool-chip__index mono">{String(index + 2).padStart(2, "0")}</span><strong>{tool.label}</strong><span>{tool.type}</span></div>)}
          </div>
        </div>
        <div className="deployment-banner">
          <div>
            <h3>Full-Stack Deployment</h3>
            <p>Taking web apps live, from the frontend and API to the database and hosting.</p>
          </div>
          <div className="deployment-banner__flow" aria-hidden="true">
            <span><Code2 size={24} /></span>
            <ArrowRight size={16} />
            <span><Database size={24} /></span>
            <ArrowRight size={16} />
            <span><CloudUpload size={24} /></span>
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 55, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <p className="section-index mono">04 / The journey so far</p>
          <div>
            <h2>Just getting<br /><span>started.</span></h2>
            <p className="section-copy">Four years to learn, experiment, and turn a lot of “what ifs” into “here it is.”</p>
          </div>
        </motion.div>
        <div className="timeline">
          <div className="timeline__rail"><span className="timeline__dot" /><span className="timeline__line" /><span className="timeline__dot timeline__dot--end" /></div>
          <div className="timeline__content">
            <motion.div className="timeline-card timeline-card--active" initial={{ opacity: 0, x: 65, rotateY: 12 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
              <span className="mono timeline-card__year">2026</span>
              <div><span className="timeline-card__label">The first chapter.</span><h3>A new beginning.</h3><p>Started my B.Tech in Computer Science &amp; Engineering at Maulana Azad National Institute of Technology, Bhopal.</p></div>
              <span className="timeline-card__place">Bhopal, India</span>
            </motion.div>
            <motion.div className="timeline-card" initial={{ opacity: 0, x: 65, rotateY: 12 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
              <span className="mono timeline-card__year">2026—2030</span>
              <div><span className="timeline-card__label">Learning by making.</span><h3>An undergraduate journey.</h3><p>Exploring software engineering, artificial intelligence, and the joy of building things.</p></div>
              <span className="timeline-card__place">In progress</span>
            </motion.div>
            <div className="timeline-next"><span className="mono">NEXT</span><span>The next chapter is still being written.</span><ArrowUpRight size={17} /></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-section__top"><span className="mono">05 / Building in the open</span><span className="contact-section__orb" /></div>
        <motion.div className="contact-section__main" initial={{ opacity: 0, y: 70, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <p className="eyebrow"><span className="eyebrow__rule" /> Good conversations build great things.</p>
          <h2>Have an interesting<br /><em>idea?</em></h2>
          <a className="contact-cta" href={EMAIL_HREF} onClick={openEmail}>Let’s make something interesting <ArrowUpRight size={21} /></a>
        </motion.div>
        <div className="contact-section__bottom">
          <div className="contact-intro">A project, a collaboration, or a shared curiosity.<br />I’m always up for a thoughtful conversation.</div>
          <div className="social-grid">
            {socialLinks.map(({ label, href, icon: Icon, note }) => <a className="social-link" key={label} href={href} onClick={href.startsWith("mailto:") ? openEmail : undefined} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><span>{label}</span><small>{note}</small><Icon size={17} /></a>)}
          </div>
        </div>
        <footer className="site-footer"><a className="wordmark wordmark--light" href="#top"><span className="wordmark__mark">i<span>.</span>s</span><span className="wordmark__meta">back to top ↑</span></a><span className="mono">© 2026 / Ishan Shaji</span><button className="copy-email" type="button" onClick={copyEmail}>{copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy email</>}</button></footer>
      </section>
    </main>
  );
}
