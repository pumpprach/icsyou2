import { Atom, Sparkles } from "lucide-react";

export function DreamArt() {
  return (
    <div className="dream-art" aria-hidden="true">
      <div className="orbit orbit--one" />
      <div className="orbit orbit--two" />
      <div className="planet">
        <span />
      </div>
      <div className="lab-window">
        <div className="lab-window__bar">
          <i />
          <i />
          <i />
          <span>case_ics_you / 001</span>
        </div>
        <div className="lab-window__body">
          <div className="lab-window__label">CLASSIFIED / DREAM LAB ✦</div>
          <div className="lab-window__title">
            Decode your
            <br />
            <em>dream.</em>
          </div>
          <div className="code-line code-line--a" />
          <div className="code-line code-line--b" />
          <div className="code-line code-line--c" />
          <div className="lab-window__graph">
            <svg viewBox="0 0 230 74">
              <path
                d="M4 57C37 14 58 15 80 40s41 28 68-4 45-16 78-28"
                fill="none"
                stroke="#7CE7F6"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="226" cy="8" r="6" fill="#7CE7F6" />
            </svg>
          </div>
        </div>
        <div className="lab-window__stand" />
      </div>
      <div className="float-card float-card--one">
        <Sparkles size={27} />
      </div>
      <div className="float-card float-card--two">
        <Atom size={32} />
      </div>
      <div className="art-chip art-chip--top">
        <Sparkles size={15} /> clue found: curiosity
      </div>
      <div className="art-chip art-chip--bottom">
        <span /> access: dream_lab
      </div>
      <span className="art-star art-star--one">✦</span>
      <span className="art-star art-star--two">✧</span>
      <span className="art-star art-star--three">✦</span>
    </div>
  );
}
