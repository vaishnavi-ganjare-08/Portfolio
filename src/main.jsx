import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download, Menu, X,
  Code2, Cpu, BrainCircuit, Trophy, GraduationCap, BriefcaseBusiness,
  FileText, ExternalLink, Upload, Pencil, Save, Sparkles, ChevronRight
} from "lucide-react";
import "./styles.css";

const initialProjects = [
  { name: "Electro-Tutor", type: "AI · Education · Electronics", desc: "An AI-powered virtual electronics lab assistant concept designed to support electronics experiments and troubleshooting.", tags: ["AI", "Electronics", "Education"], link: "" },
  { name: "FinanceFlow AI", type: "AI · FinTech", desc: "A smart student financial management application concept focused on helping students understand and manage their spending.", tags: ["AI", "FinTech", "Personal Finance"], link: "" },
  { name: "ResQAgent", type: "Disaster Management", desc: "A disaster resource allocation project concept focused on prioritizing needs and coordinating relief resources.", tags: ["JavaScript", "Disaster Management", "Decision Support"], link: "" },
  { name: "DRUSHY", type: "3D Mapping · Disaster Response", desc: "A video-based 3D disaster mapping project concept for understanding affected areas and supporting response planning.", tags: ["3D Mapping", "Video", "Disaster Response"], link: "" },
  { name: "Hidden Trail", type: "Project", desc: "Add a short description of this project, its purpose, and the problem it solves.", tags: ["Add technologies"], link: "" }
];

const skills = [
  ["Programming", ["Java", "Python", "C", "JavaScript"]],
  ["Web Development", ["HTML", "CSS", "JavaScript"]],
  ["Database", ["MySQL"]],
  ["AI & Machine Learning", ["Machine Learning", "Deep Learning"]],
  ["Tools", ["GitHub"]]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photo, setPhoto] = useState("");
  const [resume, setResume] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [projects, setProjects] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vg-projects")) || initialProjects; } catch { return initialProjects; }
  });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [active, setActive] = useState("home");

  const nav = ["Home", "About", "Skills", "Projects", "Education", "Achievements", "Certifications", "Resume", "Contact"];
  const initials = "VG";

  function updateProject(index, key, value) {
    setProjects(prev => prev.map((p, i) => i === index ? { ...p, [key]: value } : p));
  }
  function saveProjects() {
    localStorage.setItem("vg-projects", JSON.stringify(projects));
    setEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2500);
  }
  function handlePhoto(e) {
    const f = e.target.files?.[0]; if (!f) return;
    if (!f.type.startsWith("image/")) return alert("Please choose an image file.");
    const r = new FileReader(); r.onload = () => setPhoto(r.result); r.readAsDataURL(f);
  }
  function handleResume(e) {
    const f = e.target.files?.[0]; if (!f) return;
    if (f.type !== "application/pdf") return alert("Please upload a PDF resume.");
    const url = URL.createObjectURL(f); setResume(url); setResumeName(f.name);
  }
  function downloadResume() {
    if (!resume) { document.getElementById("resume-upload")?.click(); return; }
    const a = document.createElement("a"); a.href = resume; a.download = resumeName || "Vaishnavi-Ganjare-Resume.pdf"; a.click();
  }
  function sendMessage(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const subject = encodeURIComponent(fd.get("subject"));
    const body = encodeURIComponent(`Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`);
    window.location.href = `mailto:vaishnaviganjare22@gmail.com?subject=${subject}&body=${body}`;
  }

  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">V</span> vaishnavi<span className="brand-dot">.</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => {setMenuOpen(false); setActive(n.toLowerCase());}}>{n}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section id="home" className="hero section">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR LEARNING & OPPORTUNITIES</div>
          <h1>Hi, I'm <span>Vaishnavi</span><br/>I build ideas into<br/><span className="gradient-text">real solutions.</span></h1>
          <p className="hero-lead">Third-Year Electronics & Computer Engineering student · Aspiring Software Engineer / AI Engineer.</p>
          <p className="muted">Passionate about programming, problem-solving, AI and building technology that solves real-world problems.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a>
            <button className="btn secondary" onClick={downloadResume}><Download size={17}/> Download resume</button>
          </div>
          <div className="social-row">
            <a href="https://github.com/vaishnavi-ganjare-08" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href="https://www.linkedin.com/in/vaishnavi-ganjare" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href="mailto:vaishnaviganjare22@gmail.com"><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="profile-card">
            <div className="profile-top"><span>PORTFOLIO / 2028</span><Sparkles size={16}/></div>
            <div className="avatar-wrap">
              {photo ? <img src={photo} alt="Vaishnavi profile"/> : <div className="avatar-placeholder"><span>{initials}</span><small>YOUR PHOTO</small></div>}
            </div>
            <label className="photo-upload"><Upload size={14}/> {photo ? "Change photo" : "Upload profile photo"}<input type="file" accept="image/*" onChange={handlePhoto}/></label>
            <div className="profile-name">Vaishnavi Ganjare</div>
            <div className="profile-role">Electronics & Computer Engineering</div>
            <div className="profile-meta"><span><MapPin size={13}/> Sangamner, India</span><span><GraduationCap size={14}/> Class of 2028</span></div>
          </div>
          <div className="float-chip chip-ai"><BrainCircuit size={17}/> AI & ML</div>
          <div className="float-chip chip-code"><Code2 size={17}/> Software</div>
        </div>
        <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span/></a>
      </section>

      <section id="about" className="section content-section">
        <SectionHead number="01" label="GET TO KNOW ME" title="A little about me."/>
        <div className="about-grid">
          <div className="about-main glass">
            <div className="quote-mark">“</div>
            <p className="about-text">To build my career as an Electronics and Computer Engineering student by applying my programming, problem-solving and technical skills to real-world projects. I am eager to learn new technologies, gain practical experience, work effectively in a team and contribute to the organization while continuously improving my skills.</p>
            <div className="about-foot"><span className="line"/> <span>Curious mind. Consistent learner. Practical builder.</span></div>
          </div>
          <div className="about-side">
            <div className="mini-stat glass"><span className="stat-icon"><GraduationCap/></span><strong>8.65</strong><small>Engineering CGPA</small></div>
            <div className="mini-stat glass"><span className="stat-icon"><Trophy/></span><strong>2nd Rank</strong><small>AIthon 1.0</small></div>
            <div className="mini-stat glass"><span className="stat-icon"><Code2/></span><strong>05</strong><small>Featured projects</small></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section content-section">
        <SectionHead number="02" label="WHAT I WORK WITH" title="Skills & technologies."/>
        <p className="section-intro">A growing toolkit across software development, web technologies and artificial intelligence.</p>
        <div className="skill-grid">{skills.map(([group, items], i) => <div className="skill-card glass" key={group}>
          <div className="skill-card-head"><span className="skill-num">0{i+1}</span><h3>{group}</h3></div>
          <div className="skill-pills">{items.map(s => <span key={s}>{s}</span>)}</div>
        </div>)}</div>
      </section>

      <section id="projects" className="section content-section">
        <div className="section-head-row"><SectionHead number="03" label="SELECTED WORK" title="Projects with purpose."/><button className="edit-btn" onClick={() => editing ? saveProjects() : setEditing(true)}>{editing ? <><Save size={15}/> Save changes</> : <><Pencil size={15}/> Edit projects</>}</button></div>
        {saved && <div className="saved-note">Project details saved in this browser.</div>}
        <p className="section-intro">A selection of projects and concepts exploring practical applications of technology.</p>
        <div className="project-grid">{projects.map((p, i) => <article className="project-card glass" key={p.name}>
          <div className={`project-art art-${i+1}`}><span>0{i+1}</span><div className="art-icon">{[<Cpu/>,<BrainCircuit/>,<Sparkles/>,<MapPin/>,<Code2/>][i]}</div><div className="art-lines"/></div>
          <div className="project-content">
            <div className="project-type">{p.type}</div>
            {editing ? <input className="edit-input project-title-input" value={p.name} onChange={e => updateProject(i,"name",e.target.value)}/> : <h3>{p.name}</h3>}
            {editing ? <textarea className="edit-input" value={p.desc} onChange={e => updateProject(i,"desc",e.target.value)}/> : <p>{p.desc}</p>}
            <div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
            {editing ? <input className="edit-input" placeholder="GitHub or live project URL (optional)" value={p.link} onChange={e => updateProject(i,"link",e.target.value)}/> :
              <a className="project-link" href={p.link || "#contact"} target={p.link ? "_blank" : undefined} rel="noreferrer">{p.link ? "View project" : "Project details on request"} <ArrowUpRight size={15}/></a>}
          </div>
        </article>)}</div>
        {editing && <p className="edit-help">Edit descriptions and add real project URLs. Changes are saved locally in this browser.</p>}
      </section>

      <section id="education" className="section content-section">
        <SectionHead number="04" label="MY JOURNEY" title="Education & academics."/>
        <div className="education-layout">
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">2028 · EXPECTED</div><h3>Amrutvahini College of Engineering</h3><p>Electronics and Computer Engineering · Third Year</p><div className="grade-row"><span>CGPA</span><strong>8.65</strong><span>SGPA</span><strong>8.32 · 8.95</strong></div></div>
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">HSC</div><h3>Maharashtra Bhushan Junior College</h3><p>Paithan · Maharashtra State Board</p><div className="grade-row"><span>Percentage</span><strong>88.33%</strong></div></div>
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">SSC</div><h3>Shahu Vidyalaya</h3><p>Jaikwadi · Maharashtra State Board</p><div className="grade-row"><span>Percentage</span><strong>87.8%</strong></div></div>
          </div>
          <div className="academic-highlight glass"><GraduationCap size={30}/><span className="highlight-label">ACADEMIC SNAPSHOT</span><strong>8.65<span>/10</span></strong><p>Engineering CGPA</p><div className="highlight-divider"/><div className="highlight-bottom"><span>HSC <b>88.33%</b></span><span>SSC <b>87.8%</b></span></div></div>
        </div>
      </section>

      <section id="achievements" className="section content-section">
        <SectionHead number="05" label="MILESTONES" title="Achievements & recognition."/>
        <div className="achievement-grid">
          <div className="achievement-card glass featured"><div className="achievement-icon"><Trophy/></div><span className="achievement-label">COMPETITION · AIthon 1.0</span><h3>2nd Rank</h3><p>Recognized with second rank at AIthon 1.0.</p><div className="achievement-watermark">02</div></div>
          <div className="achievement-card glass"><div className="achievement-icon"><Trophy/></div><span className="achievement-label">HACKATHON · TechFiesta 2026</span><h3>Rank 116</h3><p>Participated in TechFiesta 2026.</p></div>
          <div className="achievement-card glass"><div className="achievement-icon"><Sparkles/></div><span className="achievement-label">CONTINUOUS LEARNING</span><h3>Hackathon participant</h3><p>Participated in multiple hackathons and explored collaborative problem-solving.</p></div>
        </div>
      </section>

      <section id="certifications" className="section content-section">
        <SectionHead number="06" label="LEARNING & GROWTH" title="Certifications."/>
        <div className="cert-list">
          {[
            ["Partnering with AI in the Workplace","Deloitte","AI & Workplace"],
            ["Microsoft 365 Copilot & AI","Completed 10 Microsoft AI learning modules","AI Tools"],
            ["MATLAB Onramp","MATLAB","Technical Learning"],
            ["MATLAB Desktop Tools and Troubleshooting Scripts","MATLAB","Technical Learning"]
          ].map(([title, provider, tag],i)=><div className="cert-item glass" key={title}><div className="cert-icon"><FileText/></div><div className="cert-info"><span>{tag}</span><h3>{title}</h3><p>{provider}</p></div><span className="cert-index">0{i+1}</span></div>)}
        </div>
      </section>

      <section id="resume" className="section content-section">
        <SectionHead number="07" label="MY EXPERIENCE ON PAPER" title="Resume."/>
        <div className="resume-panel glass">
          <div className="resume-symbol"><FileText size={42}/><span>PDF</span></div>
          <div className="resume-copy"><span className="eyebrow">LET'S MAKE IT OFFICIAL</span><h3>Want to know more?</h3><p>Upload your latest resume PDF here. Once uploaded, the download button will let visitors download that file during this session.</p>
            <div className="resume-actions"><label className="btn secondary upload-label"><Upload size={16}/> {resumeName ? "Replace PDF" : "Upload resume PDF"}<input id="resume-upload" type="file" accept="application/pdf,.pdf" onChange={handleResume}/></label><button className="btn primary" onClick={downloadResume}><Download size={16}/> Download resume</button></div>
            {resumeName && <div className="file-name"><FileText size={14}/> {resumeName} <span>Ready</span></div>}
          </div>
        </div>
      </section>

      <section id="contact" className="section content-section contact-section">
        <SectionHead number="08" label="GET IN TOUCH" title="Let's build something."/>
        <div className="contact-grid">
          <div className="contact-copy"><h3>Have an opportunity<br/>or an idea?</h3><p>I'm eager to learn, collaborate and contribute to meaningful projects. Feel free to reach out.</p>
            <a className="contact-detail" href="mailto:vaishnaviganjare22@gmail.com"><span><Mail/></span><div><small>EMAIL</small><b>vaishnaviganjare22@gmail.com</b></div><ArrowUpRight/></a>
            <a className="contact-detail" href="tel:+919370616988"><span><Phone/></span><div><small>PHONE</small><b>+91 93706 16988</b></div><ArrowUpRight/></a>
            <div className="contact-detail"><span><MapPin/></span><div><small>LOCATION</small><b>Sangamner, Maharashtra</b></div></div>
            <div className="contact-social"><a href="https://github.com/vaishnavi-ganjare-08" target="_blank" rel="noreferrer"><Github/></a><a href="https://www.linkedin.com/in/vaishnavi-ganjare" target="_blank" rel="noreferrer"><Linkedin/></a></div>
          </div>
          <form className="contact-form glass" onSubmit={sendMessage}>
            <label>Your name<input name="name" placeholder="Enter your name" required/></label>
            <label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label>
            <label>Subject<input name="subject" placeholder="What would you like to discuss?" required/></label>
            <label>Message<textarea name="message" rows="4" placeholder="Write your message..." required/></label>
            <button className="btn primary submit-btn" type="submit">Send via email <ArrowUpRight size={17}/></button>
            <small className="form-note">This opens your email app with the message pre-filled; it does not send automatically.</small>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">V</span> vaishnavi<span className="brand-dot">.</span></a><p>Designed with purpose · Built for what's next.</p><span>© {new Date().getFullYear()} Vaishnavi Ganjare</span></footer>
    <a href="#home" className="back-top" aria-label="Back to top">↑</a>
  </div>;
}

function SectionHead({number,label,title}) {
  return <div className="section-head"><div className="section-kicker"><span>{number}</span><i/>{label}</div><h2>{title}</h2></div>;
}

createRoot(document.getElementById("root")).render(<App/>);