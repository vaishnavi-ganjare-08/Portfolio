import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Mail, Phone, MapPin, Menu, X,
  Code2, Cpu, BrainCircuit, Trophy, GraduationCap,
  FileText, Sparkles, Eye, Check, Copy, Award,
  Layers, Terminal, Compass, ShieldAlert, Wallet, Printer
} from "lucide-react";
import "./styles.css";
import profilePhoto from "./assets/profile.jpg";

function Github({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function Linkedin({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const PROJECTS = [
  {
    id: "electro-tutor",
    name: "Electro-Tutor",
    category: "AI",
    type: "AI · Education · Electronics",
    summary: "An AI-powered virtual electronics lab assistant designed to guide students through circuit experiments and troubleshooting.",
    problem: "Electronics learners often get stuck debugging hardware setups and circuit behavior without immediate lab mentorship.",
    approach: "Combines domain context in electronics with AI-driven step-by-step troubleshooting guidance for practical lab workflows.",
    tags: ["AI", "Electronics", "Education"],
    icon: Cpu
  },
  {
    id: "financeflow-ai",
    name: "FinanceFlow AI",
    category: "AI",
    type: "AI · FinTech · Student Tools",
    summary: "A smart student financial management application focused on helping students understand spending patterns and build better habits.",
    problem: "Students frequently lack clear visibility into recurring expenses and actionable budgeting insights.",
    approach: "Frames personal expense tracking around intelligent categorization and straightforward financial clarity.",
    tags: ["AI", "FinTech", "Personal Finance"],
    icon: Wallet
  },
  {
    id: "resqagent",
    name: "ResQAgent",
    category: "Disaster Tech",
    type: "Disaster Management · Decision Support",
    summary: "A disaster resource allocation system focused on prioritizing urgent needs and coordinating relief distribution.",
    problem: "During emergencies, mismatched resource allocation slows down response across affected zones.",
    approach: "Applies structured priority rules and JavaScript-driven decision support to coordinate limited relief supplies.",
    tags: ["JavaScript", "Disaster Management", "Decision Support"],
    icon: ShieldAlert
  },
  {
    id: "drushy",
    name: "DRUSHY",
    category: "Disaster Tech",
    type: "3D Mapping · Disaster Response",
    summary: "A video-based 3D disaster mapping solution for assessing affected areas and supporting response planning.",
    problem: "Flat imagery and fragmented reports make rapid spatial assessment difficult in disaster-hit regions.",
    approach: "Explores video-to-3D scene understanding to give response teams clearer situational awareness of terrain and impact.",
    tags: ["3D Mapping", "Computer Vision", "Disaster Response"],
    icon: Compass
  }
];

const ENGINEERING_PILLARS = [
  {
    title: "Software Engineering",
    desc: "Strong fundamentals in Java, Python, C, and JavaScript with focus on clean logic and structured problem-solving.",
    icon: Code2
  },
  {
    title: "AI & Applied ML",
    desc: "Exploring Machine Learning and Deep Learning concepts to build intelligent assistants and decision-support tools.",
    icon: BrainCircuit
  },
  {
    title: "Electronics + Computing",
    desc: "Bridging hardware awareness with modern software workflows through ECE coursework and MATLAB technical computing.",
    icon: Cpu
  }
];

const SKILL_GROUPS = [
  { group: "Programming Languages", items: ["Java", "Python", "C", "JavaScript"] },
  { group: "Web Technologies", items: ["HTML", "CSS", "JavaScript"] },
  { group: "Database Systems", items: ["MySQL"] },
  { group: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning"] },
  { group: "Tools & Computing", items: ["GitHub", "MATLAB"] }
];

const CERTIFICATIONS = [
  {
    title: "Partnering with AI in the Workplace",
    provider: "Deloitte",
    tag: "AI & Workplace"
  },
  {
    title: "Microsoft 365 Copilot & AI",
    provider: "Completed 10 Microsoft AI learning modules",
    tag: "AI Productivity & Tools"
  },
  {
    title: "MATLAB Onramp",
    provider: "MathWorks · MATLAB",
    tag: "Technical Computing"
  },
  {
    title: "MATLAB Desktop Tools and Troubleshooting Scripts",
    provider: "MathWorks · MATLAB",
    tag: "Technical Computing"
  }
];

const FOCUS_AREAS = [
  "Software Engineering",
  "AI & Machine Learning",
  "Full-Stack Web Development",
  "Algorithmic Problem Solving"
];

const NAV_ITEMS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Achievements",
  "Certifications",
  "Resume",
  "Contact"
];

const SUBJECT_PRESETS = [
  "Internship Opportunity",
  "Software / AI Engineering Role",
  "Project Collaboration"
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [focusIdx, setFocusIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactSubject, setContactSubject] = useState("");
  const [formSent, setFormSent] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef(null);

  const projectCategories = ["All", "AI", "Disaster Tech"];
  const filteredProjects = useMemo(
    () => (projectFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter)),
    [projectFilter]
  );

  useEffect(() => {
    const id = setInterval(() => setFocusIdx((i) => (i + 1) % FOCUS_AREAS.length), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((el) => sectionObserver.observe(el));
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const anyModal = resumeModalOpen || Boolean(selectedProject);
    document.body.style.overflow = anyModal ? "hidden" : "";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setResumeModalOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [resumeModalOpen, selectedProject]);

  function handleCardMove(e) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: Number((-y * 7).toFixed(2)), ry: Number((x * 9).toFixed(2)) });
  }

  function handleSpotlight(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  function copyEmail() {
    navigator.clipboard?.writeText("vaishnaviganjare22@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }

  function requestProjectWalkthrough(projectName) {
    setSelectedProject(null);
    setContactSubject(`Project Walkthrough Request: ${projectName}`);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  function sendMessage(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(fd.get("subject") || ""));
    const body = encodeURIComponent(
      `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`
    );
    window.location.href = `mailto:vaishnaviganjare22@gmail.com?subject=${subject}&body=${body}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  }

  return (
    <div className="app">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">V</span> vaishnavi<span className="brand-dot">.</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            );
          })}
        </nav>
        <a className="nav-cta" href="#contact">
          Hire / Connect <ArrowUpRight size={15} />
        </a>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-grid-bg" aria-hidden="true" />

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" /> OPEN TO INTERNSHIPS &amp; SOFTWARE / AI ROLES
            </div>
            <h1>
              Hi, I&apos;m <span>Vaishnavi</span>
              <br />I engineer ideas into
              <br />
              <span className="gradient-text">practical solutions.</span>
            </h1>
            <p className="hero-lead">
              Third-Year Electronics &amp; Computer Engineering student · Specializing in{" "}
              <span key={focusIdx} className="focus-cycler">{FOCUS_AREAS[focusIdx]}</span>
            </p>
            <p className="muted">
              Building real-world software and AI concepts with a strong academic record (8.65 CGPA),
              2nd Rank at AIthon 1.0, and hands-on problem-solving across Java, Python, and Web technologies.
            </p>

            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                Explore projects <ArrowUpRight size={17} />
              </a>
              <button type="button" className="btn secondary" onClick={() => setResumeModalOpen(true)}>
                <Eye size={17} /> Check out resume
              </button>
            </div>

            <div className="proof-strip" aria-label="Key highlights">
              <div><strong>8.65</strong><span>Engineering CGPA</span></div>
              <span className="proof-sep" />
              <div><strong>2nd Rank</strong><span>AIthon 1.0</span></div>
              <span className="proof-sep" />
              <div><strong>Class of 2028</strong><span>B.E. ECE</span></div>
            </div>

            <div className="social-row">
              <a href="https://github.com/vaishnavi-ganjare-08" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/vaishnavi-ganjare" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
              <button type="button" className="copy-email-btn" onClick={copyEmail}>
                {copiedEmail ? <Check size={15} /> : <Mail size={15} />}
                {copiedEmail ? "Email copied!" : "vaishnaviganjare22@gmail.com"}
              </button>
            </div>
          </div>

          <div
            className="hero-visual"
            onMouseMove={handleCardMove}
            onMouseLeave={() => setCardTilt({ rx: 0, ry: 0 })}
          >
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div
              ref={cardRef}
              className="profile-card spotlight-card"
              onMouseMove={handleSpotlight}
              style={{
                transform: `perspective(950px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`
              }}
            >
              <div className="profile-top">
                <span>CANDIDATE PROFILE</span>
                <span className="status-pill">
                  <Sparkles size={13} /> B.E. 2028
                </span>
              </div>

              <div className="avatar-wrap">
                <img
                  className="profile-photo"
                  src={profilePhoto}
                  alt="Vaishnavi Rameshwarappa Ganjare"
                />
              </div>

              <div className="profile-name">Vaishnavi Ganjare</div>
              <div className="profile-role">Electronics &amp; Computer Engineering</div>

              <div className="profile-highlights">
                <span><Trophy size={12} /> 2nd Rank · AIthon 1.0</span>
                <span><Code2 size={12} /> Java · Python · JS</span>
              </div>

              <div className="profile-meta">
                <span><MapPin size={13} /> Sangamner, India</span>
                <span><GraduationCap size={14} /> CGPA 8.65</span>
              </div>
            </div>

            <div className="float-chip chip-ai">
              <BrainCircuit size={16} /> AI &amp; ML
            </div>
            <div className="float-chip chip-code">
              <Terminal size={16} /> Software Eng.
            </div>
          </div>

          <a className="scroll-hint" href="#about">
            SCROLL TO EXPLORE <span />
          </a>
        </section>

        <section id="about" className="section content-section">
          <div className="reveal">
            <SectionHead number="01" label="ENGINEERING PROFILE" title="How I think & build." />
          </div>
          <div className="about-grid">
            <div className="about-main glass spotlight-card reveal" onMouseMove={handleSpotlight}>
              <div className="quote-mark">“</div>
              <p className="about-text">
                I&apos;m a Third-Year Electronics and Computer Engineering student focused on turning
                programming fundamentals, algorithmic problem-solving, and AI/ML knowledge into
                reliable real-world software. I thrive in collaborative engineering teams, learn
                new stacks rapidly, and care about building technology with measurable purpose.
              </p>
              <div className="pillar-grid">
                {ENGINEERING_PILLARS.map((pillar) => {
                  const IconComp = pillar.icon;
                  return (
                    <div className="pillar-item" key={pillar.title}>
                      <div className="pillar-icon"><IconComp size={16} /></div>
                      <div>
                        <h4>{pillar.title}</h4>
                        <p>{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="about-side">
              <div className="mini-stat glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "60ms" }}>
                <span className="stat-icon"><GraduationCap /></span>
                <strong>8.65 / 10</strong>
                <small>Engineering CGPA (SGPA 8.95)</small>
              </div>
              <div className="mini-stat glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "120ms" }}>
                <span className="stat-icon"><Trophy /></span>
                <strong>2nd Rank</strong>
                <small>AIthon 1.0 Competition</small>
              </div>
              <div className="mini-stat glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "180ms" }}>
                <span className="stat-icon"><Layers /></span>
                <strong>04 Projects</strong>
                <small>AI, FinTech &amp; Disaster Tech</small>
              </div>
              <div className="mini-stat glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "240ms" }}>
                <span className="stat-icon"><Award /></span>
                <strong>4 Certs</strong>
                <small>Deloitte · Microsoft · MATLAB</small>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section content-section">
          <div className="reveal">
            <SectionHead number="02" label="TECHNICAL STACK" title="Skills & technologies." />
            <p className="section-intro">
              Core languages, web fundamentals, databases, and AI tooling applied across academics and hackathons.
            </p>
          </div>
          <div className="skill-grid">
            {SKILL_GROUPS.map((group, i) => (
              <div
                className="skill-card glass spotlight-card reveal"
                key={group.group}
                onMouseMove={handleSpotlight}
                style={{ "--delay": `${i * 65}ms` }}
              >
                <div className="skill-card-head">
                  <span className="skill-num">0{i + 1}</span>
                  <h3>{group.group}</h3>
                </div>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section content-section">
          <div className="section-head-row reveal">
            <SectionHead number="03" label="SELECTED WORK" title="Projects with purpose." />
            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === cat}
                  className={projectFilter === cat ? "filter-pill active" : "filter-pill"}
                  onClick={() => setProjectFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <p className="section-intro reveal">
            Structured around real-world problems — select any project to view the problem statement and approach.
          </p>

          <div className="project-grid">
            {filteredProjects.map((project, i) => {
              const IconComp = project.icon;
              return (
                <article
                  className="project-card glass spotlight-card"
                  key={`${projectFilter}-${project.id}`}
                  style={{ "--delay": `${i * 65}ms` }}
                  onMouseMove={handleSpotlight}
                  onClick={() => setSelectedProject(project)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className={`project-art art-${(i % 4) + 1}`}>
                    <span>0{i + 1}</span>
                    <div className="art-icon"><IconComp /></div>
                    <div className="art-lines" />
                  </div>
                  <div className="project-content">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <div className="project-case-preview">
                      <span><strong>Focus:</strong> {project.problem}</span>
                    </div>
                    <div className="project-tags">
                      {project.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <span className="project-link">
                      View case study <ArrowUpRight size={15} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="education" className="section content-section">
          <div className="reveal">
            <SectionHead number="04" label="ACADEMIC RECORD" title="Education & academics." />
          </div>
          <div className="education-layout">
            <div className="timeline reveal">
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">2028 · EXPECTED</div>
                <h3>Amrutvahini College of Engineering</h3>
                <p>B.E. Electronics and Computer Engineering · Third Year</p>
                <div className="grade-row">
                  <span>CGPA</span><strong>8.65</strong>
                  <span>SGPA</span><strong>8.32 · 8.95</strong>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">HSC · HIGHER SECONDARY</div>
                <h3>Maharashtra Bhushan Junior College</h3>
                <p>Paithan · Maharashtra State Board</p>
                <div className="grade-row">
                  <span>Percentage</span><strong>88.33%</strong>
                </div>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">SSC · SECONDARY</div>
                <h3>Shahu Vidyalaya</h3>
                <p>Jaikwadi · Maharashtra State Board</p>
                <div className="grade-row">
                  <span>Percentage</span><strong>87.8%</strong>
                </div>
              </div>
            </div>

            <div className="academic-highlight glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "100ms" }}>
              <GraduationCap size={30} />
              <span className="highlight-label">ACADEMIC SNAPSHOT</span>
              <strong>8.65<span>/10</span></strong>
              <p>Consistent upward academic trajectory</p>
              <div className="highlight-divider" />
              <div className="highlight-bottom">
                <span>HSC <b>88.33%</b></span>
                <span>SSC <b>87.8%</b></span>
              </div>
            </div>
          </div>
        </section>

        <section id="achievements" className="section content-section">
          <div className="reveal">
            <SectionHead number="05" label="MILESTONES" title="Achievements & recognition." />
          </div>
          <div className="achievement-grid">
            <div className="achievement-card glass spotlight-card featured reveal" onMouseMove={handleSpotlight}>
              <div className="achievement-icon"><Trophy /></div>
              <span className="achievement-label">COMPETITION · AIthon 1.0</span>
              <h3>2nd Rank</h3>
              <p>Secured second place at AIthon 1.0 for applied AI problem-solving under competitive evaluation.</p>
              <div className="achievement-watermark">02</div>
            </div>
            <div className="achievement-card glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "80ms" }}>
              <div className="achievement-icon"><Award /></div>
              <span className="achievement-label">HACKATHON · TechFiesta 2026</span>
              <h3>Rank 116</h3>
              <p>Competed in TechFiesta 2026, collaborating on rapid prototyping and technical execution.</p>
            </div>
            <div className="achievement-card glass spotlight-card reveal" onMouseMove={handleSpotlight} style={{ "--delay": "160ms" }}>
              <div className="achievement-icon"><Sparkles /></div>
              <span className="achievement-label">TEAM COLLABORATION</span>
              <h3>Multi-Hackathon Builder</h3>
              <p>Active participant across multiple engineering hackathons focused on real-world utility.</p>
            </div>
          </div>
        </section>

        <section id="certifications" className="section content-section">
          <div className="reveal">
            <SectionHead number="06" label="VERIFIED CREDENTIALS" title="Certifications." />
          </div>
          <div className="cert-list">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                className="cert-item glass spotlight-card reveal"
                key={cert.title}
                onMouseMove={handleSpotlight}
                style={{ "--delay": `${i * 60}ms` }}
              >
                <div className="cert-icon"><FileText /></div>
                <div className="cert-info">
                  <span>{cert.tag}</span>
                  <h3>{cert.title}</h3>
                  <p>{cert.provider}</p>
                </div>
                <span className="cert-index">0{i + 1}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="resume" className="section content-section">
          <div className="reveal">
            <SectionHead number="07" label="CURRICULUM VITAE" title="Resume." />
          </div>
          <div className="resume-panel glass spotlight-card reveal" onMouseMove={handleSpotlight}>
            <div className="resume-symbol">
              <FileText size={42} />
              <span>ATS CV</span>
            </div>
            <div className="resume-copy">
              <span className="eyebrow">ONE-CLICK RECRUITER VIEW</span>
              <h3>Inspect my full resume in a clean view.</h3>
              <p>
                Open the formatted resume viewer to review education, technical skills, projects,
                achievements, and certifications—with a direct PDF download button inside.
              </p>
              <div className="resume-actions">
                <button type="button" className="btn primary" onClick={() => setResumeModalOpen(true)}>
                  <Eye size={16} /> Check out resume
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section content-section contact-section">
          <div className="reveal">
            <SectionHead number="08" label="GET IN TOUCH" title="Let's build something." />
          </div>
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <h3>Looking for a driven<br />engineering intern or grad?</h3>
              <p>
                Available for software engineering and AI/ML opportunities, technical collaborations,
                and project walkthroughs. Reach out directly anytime.
              </p>
              <div className="contact-detail-group">
                <a className="contact-detail" href="mailto:vaishnaviganjare22@gmail.com">
                  <span><Mail /></span>
                  <div><small>EMAIL</small><b>vaishnaviganjare22@gmail.com</b></div>
                  <ArrowUpRight />
                </a>
                <button type="button" className="copy-pill" onClick={copyEmail}>
                  {copiedEmail ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                </button>
              </div>
              <a className="contact-detail" href="tel:+919370616988">
                <span><Phone /></span>
                <div><small>PHONE</small><b>+91 93706 16988</b></div>
                <ArrowUpRight />
              </a>
              <div className="contact-detail">
                <span><MapPin /></span>
                <div><small>LOCATION</small><b>Sangamner, Maharashtra, India</b></div>
              </div>
              <div className="contact-social">
                <a href="https://github.com/vaishnavi-ganjare-08" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github />
                </a>
                <a href="https://www.linkedin.com/in/vaishnavi-ganjare" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin />
                </a>
              </div>
            </div>

            <form className="contact-form glass reveal" style={{ "--delay": "100ms" }} onSubmit={sendMessage}>
              <div className="preset-row" aria-label="Quick subject presets">
                {SUBJECT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={contactSubject === preset ? "preset-chip active" : "preset-chip"}
                    onClick={() => setContactSubject(preset)}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <label>
                Your name
                <input name="name" placeholder="Recruiter / Hiring Manager name" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" placeholder="you@company.com" required />
              </label>
              <label>
                Subject
                <input
                  name="subject"
                  placeholder="Internship / Role / Collaboration"
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  required
                />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" placeholder="Share role details or message..." required />
              </label>
              <button className="btn primary submit-btn" type="submit">
                Send via email <ArrowUpRight size={17} />
              </button>
              {formSent && (
                <div className="form-sent">Opening your email client with the pre-filled message...</div>
              )}
              <small className="form-note">
                Opens your default email application with the message pre-filled.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">V</span> vaishnavi<span className="brand-dot">.</span>
        </a>
        <p>Electronics &amp; Computer Engineering · Software &amp; AI Portfolio</p>
        <span>© {new Date().getFullYear()} Vaishnavi Ganjare</span>
      </footer>

      <a href="#home" className="back-top" aria-label="Back to top">↑</a>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div
            className="modal-card glass"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <span className="eyebrow">{selectedProject.type}</span>
                <h3 id="project-modal-title">{selectedProject.name}</h3>
              </div>
              <button type="button" className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <p className="modal-desc">{selectedProject.summary}</p>
            <div className="case-blocks">
              <div className="case-block">
                <small>PROBLEM FOCUS</small>
                <p>{selectedProject.problem}</p>
              </div>
              <div className="case-block">
                <small>ENGINEERING APPROACH</small>
                <p>{selectedProject.approach}</p>
              </div>
            </div>
            <div className="project-tags">
              {selectedProject.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn primary"
                onClick={() => requestProjectWalkthrough(selectedProject.name)}
              >
                Request walkthrough <ArrowUpRight size={16} />
              </button>
              <a
                className="btn secondary"
                href="https://github.com/vaishnavi-ganjare-08"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> View GitHub profile
              </a>
            </div>
          </div>
        </div>
      )}

      {resumeModalOpen && (
        <div className="modal-backdrop" onClick={() => setResumeModalOpen(false)}>
          <div
            className="resume-modal glass"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-bar">
              <div>
                <span className="eyebrow">RESUME PREVIEW</span>
                <h3 id="resume-modal-title">Vaishnavi Ganjare — Resume</h3>
              </div>
              <div className="resume-modal-actions">
                <button type="button" className="btn primary" onClick={() => window.print()}>
                  <Printer size={16} /> Download Resume (PDF)
                </button>
                <button type="button" className="modal-close" onClick={() => setResumeModalOpen(false)} aria-label="Close resume preview">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              <div className="resume-sheet" id="printable-resume">
                <div className="sheet-header">
                  <div>
                    <h1>Vaishnavi Rameshwarappa Ganjare</h1>
                    <p>Electronics &amp; Computer Engineering Student · Aspiring Software / AI Engineer</p>
                  </div>
                  <div className="sheet-contact">
                    <span>vaishnaviganjare22@gmail.com</span>
                    <span>+91 93706 16988 · Sangamner, Maharashtra</span>
                    <span>github.com/vaishnavi-ganjare-08 · linkedin.com/in/vaishnavi-ganjare</span>
                  </div>
                </div>

                <div className="sheet-section">
                  <h4>SUMMARY</h4>
                  <p>
                    Third-year Electronics and Computer Engineering student (8.65 CGPA) applying
                    programming, problem-solving, and AI/ML skills to real-world software projects
                    with proven hackathon execution (2nd Rank, AIthon 1.0).
                  </p>
                </div>

                <div className="sheet-section">
                  <h4>EDUCATION</h4>
                  <div className="sheet-row">
                    <div>
                      <strong>Amrutvahini College of Engineering</strong>
                      <span>B.E. Electronics &amp; Computer Engineering (Third Year · Expected 2028)</span>
                    </div>
                    <b>CGPA: 8.65 · SGPA: 8.32 / 8.95</b>
                  </div>
                  <div className="sheet-row">
                    <div>
                      <strong>Maharashtra Bhushan Junior College, Paithan</strong>
                      <span>HSC · Maharashtra State Board</span>
                    </div>
                    <b>88.33%</b>
                  </div>
                  <div className="sheet-row">
                    <div>
                      <strong>Shahu Vidyalaya, Jaikwadi</strong>
                      <span>SSC · Maharashtra State Board</span>
                    </div>
                    <b>87.8%</b>
                  </div>
                </div>

                <div className="sheet-section">
                  <h4>TECHNICAL SKILLS</h4>
                  <p>
                    <strong>Programming:</strong> Java, Python, C, JavaScript &nbsp;|&nbsp;{" "}
                    <strong>Web:</strong> HTML, CSS, JavaScript &nbsp;|&nbsp;{" "}
                    <strong>Database:</strong> MySQL &nbsp;|&nbsp;{" "}
                    <strong>AI &amp; ML:</strong> Machine Learning, Deep Learning &nbsp;|&nbsp;{" "}
                    <strong>Tools:</strong> GitHub, MATLAB
                  </p>
                </div>

                <div className="sheet-section">
                  <h4>PROJECTS</h4>
                  {PROJECTS.map((p) => (
                    <div className="sheet-project" key={p.id}>
                      <strong>{p.name}</strong> <span>({p.type})</span> — {p.summary}
                    </div>
                  ))}
                </div>

                <div className="sheet-cols">
                  <div className="sheet-section">
                    <h4>ACHIEVEMENTS</h4>
                    <ul>
                      <li><strong>2nd Rank</strong> — AIthon 1.0</li>
                      <li><strong>Rank 116</strong> — TechFiesta 2026</li>
                      <li>Active multi-hackathon participant</li>
                    </ul>
                  </div>
                  <div className="sheet-section">
                    <h4>CERTIFICATIONS</h4>
                    <ul>
                      <li>Partnering with AI in the Workplace (Deloitte)</li>
                      <li>Microsoft 365 Copilot &amp; AI (10 modules)</li>
                      <li>MATLAB Onramp &amp; Desktop Tools (MATLAB)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionHead({ number, label, title }) {
  return (
    <div className="section-head">
      <div className="section-kicker">
        <span>{number}</span>
        <i />
        {label}
      </div>
      <h2>{title}</h2>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
