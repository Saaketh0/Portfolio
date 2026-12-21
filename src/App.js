import { useEffect, useRef, useState } from "react";
import CanyonBackground from "./CanyonBackground";
import { ProjectsList } from "./components/ProjectsSection";
import { IntroductionText } from "./components/IntroductionSection";
import { CONTACT, RESUME_URL } from "./constants/siteConfig";

function Section({ id, title, children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <section id={id} className="content-section"><h2 ref={ref} className={`section-heading${visible ? " is-visible" : ""}`}>{title}</h2>{children}</section>;
}

function App() {
  const [notice, setNotice] = useState("");
  const [aboutIndex, setAboutIndex] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = document.getElementById("about");
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / distance));
      setAboutIndex(progress < 0.1 ? -1 : Math.min(2, Math.floor((progress - 0.1) / 0.9 * 3)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const [selectedTopic, setSelectedTopic] = useState("All");

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("saakethsodanapalli@gmail.com");
      setNotice("saakethsodanapalli@gmail.com copied to clipboard!");
    } catch {
      setNotice("Can't copy to clipboard! Email: saakethsodanapalli@gmail.com");
    }
  };

  return (
    <main>
      <CanyonBackground />
      <div className="welcome" aria-hidden="true"><span className="welcome-bigger">Welcome!</span><span className="welcome-nomaden">Welcome!</span></div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to About Me">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </a>
      <header className="topbar">
        <h1>Saaketh Sodanapalli</h1>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About Me</a>
          <a href="#projects">Projects</a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
        <div className="socials" aria-label="Social profiles">
          <button type="button" title="Copy email" aria-label="Copy email address" onClick={copyEmail}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h2V8.5l6 4.5 6-4.5V20h2c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm-8 6.5L4.6 5h14.8L12 10.5Z" /></svg>
          </button>
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.14c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.54 0-1.22.44-2.23 1.15-3.01-.12-.28-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.69.11 2.97.72.78 1.15 1.79 1.15 3.01 0 4.3-2.63 5.25-5.14 5.53.4.35.76 1.03.76 2.08v3.14c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" /></svg>
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.75H4.96V9.2h2.97v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96V14.1c0-1.11-.02-2.53-1.55-2.53-1.55 0-1.79 1.2-1.79 2.45v4.73H9.49V9.2h2.84v1.3h.04c.4-.75 1.36-1.55 2.8-1.55 3 0 3.58 1.97 3.58 4.53v5.27Z" /></svg>
          </a>
          <a href="https://x.com/Sodanopolis" target="_blank" rel="noopener noreferrer" title="X" aria-label="X">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.34l7.24-8.28L.8 2h6.4l4.42 5.84L18.9 2Zm-1.1 18h1.74L6.25 3.9H4.38L17.8 20Z" /></svg>
          </a>
        </div>
      </header>
      <Section id="about" title="About Me"><IntroductionText activeIndex={aboutIndex} /></Section>
      <Section id="projects" title="Projects">
        <div className="project-topics" aria-label="Project topics">
          {["All", "AI", "ML", "Robotics", "Fullstack", "UI/UX"].map((topic) => (
            <button key={topic} type="button" aria-pressed={selectedTopic === topic} onClick={() => setSelectedTopic(topic)}>{topic}</button>
          ))}
        </div>
        <ProjectsList selectedTopic={selectedTopic} />
      </Section>
      {notice && <div className="email-notice" role="status"><button type="button" className="notice-close" aria-label="Close notification" onClick={() => setNotice("")}>×</button>{notice}</div>}
    </main>
  );
}

export default App;
