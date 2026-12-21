import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT } from "../constants/siteConfig";

const paragraphs = [
  "I'm Saaketh!  I have a degree in Computer Engineering and Mathematics from UMass Amherst, and I’m currently on the technical team at Canyon Code.",
  "I currently specialize in AI/ML and backend systems, with interests in UI/UX and Physical AI too.",
  "Hobbies",
];

const interestDescriptions = {
  "UI/UX": "My attention span is cooked. So I try to get my message across as easily as possible. So one of my design pillars is simplicity.",
  "Robotics": "I'm more experienced in the software side of robotics, having worked with sensor fusion, reinforcement learning, and CV mainly.",
  "Backend": "I've been working deeply with distributed systems during my time at Canyon Code, working on the CanyonOS platform. I've had to deal with problems relating to concurrency, consensus, replication, fault tolerance, and more.",
  "AI/ML": "I've worked both with agentic systems and plain ML, having designed workflows augmenting LLM's, as well as designing spatially aware attention heads and finetuning models."
};

const hobbies = [
  { label: "Running", symbol: "🏃" },
  { label: "Muay Thai", symbol: "🥊" },
  { label: "Chess", symbol: "♞" },
  { label: "Lifting", symbol: "🏋" },
  { label: "Reading Books", symbol: "📖" },
  { label: "Having Fun", symbol: "✦" },
];

function HobbyOrbit({ active, loadIcons }) {
  const [burst, setBurst] = useState([]);
  const timer = useRef(null);
  const hasCelebrated = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  const celebrate = () => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (hasCelebrated.current) return;
    hasCelebrated.current = true;
    const colors = ["#ff734c", "#ffbd59", "#ffea8a", "#fa8bb2", "#a7dcff", "#c4a1ff"];
    setBurst(Array.from({ length: 360 }, () => ({
      "--x": `${Math.random() * 100}%`,
      "--drift": `${Math.random() * 320 - 160}px`,
      "--angle": `${Math.random() * 360}deg`,
      "--spin": `${(Math.random() < .5 ? -1 : 1) * (540 + Math.random() * 540)}deg`,
      "--delay": `${Math.random() * .25}s`,
      "--duration": `${1.5 + Math.random() * 1.1}s`,
      "--color": colors[Math.floor(Math.random() * colors.length)],
    })));
    timer.current = setTimeout(() => {
      setBurst([]);
      timer.current = null;
    }, 3300);
  };

  return <div className="hobby-orbit" aria-label="Hobbies">
    {burst.length > 0 && createPortal(<div className="confetti" aria-hidden="true">
      {burst.map((style, i) => <span key={i} style={style} />)}
    </div>, document.body)}
    {hobbies.map(({ label, symbol }, index) => {
      const isChess = label === "Chess";
      const Element = isChess ? "a" : "button";
      return (
        <Element key={label} type={isChess ? undefined : "button"} href={isChess ? CONTACT.chess : undefined} target={isChess ? "_blank" : undefined} rel={isChess ? "noopener noreferrer" : undefined} className={`hobby-symbol hobby-${index + 1}`} aria-label={isChess ? "Chess.com profile" : label} tabIndex={active ? 0 : -1} onMouseEnter={label === "Having Fun" ? celebrate : undefined} onFocus={label === "Having Fun" ? celebrate : undefined}>
          {isChess ? (loadIcons && <img className="hobby-icon chess-knight" loading="lazy" src={`${process.env.PUBLIC_URL}/Images/chess-knight.png`} alt="" />) : <span className="hobby-icon" aria-hidden="true">{symbol}</span>}
          <span className="hobby-label" aria-hidden="true">{label}</span>
        </Element>
      );
    })}
  </div>;
}

export function IntroductionText({ activeIndex }) {
  const [interest, setInterest] = useState(null);
  const graphRef = useRef(null);
  useEffect(() => {
    const graph = graphRef.current;
    if (activeIndex === undefined || activeIndex === 1) graph?.unpauseAnimations?.();
    else graph?.pauseAnimations?.();
  }, [activeIndex]);
  return (
    <div className={`introduction-copy${activeIndex === undefined ? "" : " is-sequenced"}`}>
      {paragraphs.map((text, index) => (
        <div key={text} className={`intro-panel${index === activeIndex ? " is-active" : ""}`} aria-hidden={activeIndex === undefined ? undefined : index !== activeIndex}>
          {index === 1 && <svg ref={graphRef} className="interest-graph" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            <g className="graph-lines" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M55 95 180 55 300 140 430 55 545 130 680 55 820 130 945 75 M55 95 105 270 235 310 300 140 390 265 545 130 570 310 680 55 740 270 820 130 945 285 M105 270 165 425 310 390 390 265 490 430 570 310 690 425 740 270 860 410 945 285 M235 310 310 390 490 430 690 425 860 410 M390 265 570 310 740 270 M8 12 55 95 12 190 105 270 4 360 165 425 70 495 310 390 M180 55 245 8 300 140 M430 55 465 5 545 130 M680 55 765 8 820 130 M945 75 996 20 980 180 945 285 998 365 860 410 950 494 690 425 M310 390 375 495 490 430 555 498 690 425" />
            </g>
            <g className="graph-travelers" fill="#ff9b2f">
              {[
                ["M55 95 L180 55 L300 140", "3.5s"],
                ["M300 140 L430 55 L545 130", "5s"],
                ["M545 130 L680 55 L820 130", "4.2s"],
                ["M820 130 L945 285 L860 410", "6s"],
                ["M105 270 L235 310 L300 140", "4.8s"],
                ["M390 265 L570 310 L740 270", "6.7s"],
                ["M165 425 L310 390 L490 430", "5.6s"],
                ["M490 430 L690 425 L860 410", "7.2s"],
                ["M680 55 L740 270 L860 410", "5.1s"],
                ["M8 12 L55 95 L12 190", "4.4s"],
                ["M945 75 L996 20 L980 180", "6.2s"],
                ["M310 390 L375 495 L490 430", "5.8s"],
              ].map(([path, duration]) => <circle key={path} r="1.2"><animateMotion path={path} dur={duration} repeatCount="indefinite" /></circle>)}
            </g>
            <g className="graph-nodes" fill="currentColor">
              {[ [55,95], [180,55], [300,140], [430,55], [545,130], [680,55], [820,130], [945,75], [105,270], [235,310], [390,265], [570,310], [740,270], [945,285], [165,425], [310,390], [490,430], [690,425], [860,410], [8,12], [12,190], [4,360], [70,495], [245,8], [465,5], [765,8], [996,20], [980,180], [998,365], [950,494], [375,495], [555,498] ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />)}
            </g>
          </svg>}
          {index === 2 ? <h3 className="hobbies-heading">{text}</h3> : <p className="text-content" >{index === 1 && interest ? interestDescriptions[interest] : text}</p>}
          {index === 1 && <div className="interest-tags">{["AI/ML", "Backend", "Robotics", "UI/UX"].map((item) => <button key={item} type="button" aria-pressed={interest === item} tabIndex={activeIndex === undefined || activeIndex === 1 ? 0 : -1} onClick={() => setInterest((current) => current === item ? null : item)}>{item}</button>)}</div>}
          {index === 2 && <HobbyOrbit active={activeIndex === undefined || index === activeIndex} loadIcons={activeIndex === undefined || activeIndex >= 0} />}
          {index === 0 && (activeIndex === undefined || activeIndex >= 0) && <div className="intro-logos">
            <img src={`${process.env.PUBLIC_URL}/Images/umass-m.png`} alt="UMass Amherst" loading="lazy" />
            <img src={`${process.env.PUBLIC_URL}/Images/canyon-logo.svg`} alt="Canyon Code" loading="lazy" />
          </div>}
        </div>
      ))}
    </div>
  );
}

export default function IntroductionSection() {
  return <section className="sections1" id="Introduction"><h1 className="Header">Introduction</h1><IntroductionText /></section>;
}
