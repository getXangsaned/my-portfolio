"use client";

export default function HeroSection() {
  return (
    <div id="hero" className="hero-section">
      <div className="hero-overlay">
        <h1 className="hero-title">Michael Perry</h1>
        <p className="hero-subtitle">
          Co-founder • Virtual Assistant • Day Trader • UI/UX Designer
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-secondary">
            View Projects
          </a>

          {/* <a href="https://github.com" target="_blank" className="btn btn-secondary">
            GitHub
          </a> */}

          <a href="/Virtual Assistant .pdf" download className="btn btn-secondary">
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
