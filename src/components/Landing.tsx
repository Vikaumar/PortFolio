import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="retro-ticker retro-ticker-top" aria-hidden="true">
          <div>VIKAS KUMAR <span>✦</span> FULL-STACK DEVELOPER <span>✦</span> DATA ANALYST <span>✦</span> SOFTWARE ENGINEER <span>✦</span> PROBLEM SOLVER <span>✦</span></div>
        </div>
        <div className="hero-issue" aria-hidden="true">
          <span>PORTFOLIO</span>
          <strong>26</strong>
          <span>VOL. 01</span>
        </div>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              <span className="typewriter-text">VIKAS</span>
              <br />
              <span className="typewriter-text">KUMAR</span><span className="typing-cursor">|</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>I’m a</h3>
            <h2 className="landing-info-h2">
              <span className="role-track" aria-label="Full-Stack Developer, Data Analyst, Software Engineer, Problem Solver">
                <span>Full-Stack Developer</span>
                <span>Data Analyst</span>
                <span>Software Engineer</span>
                <span>Problem Solver</span>
              </span>
            </h2>
          </div>
          <div className="landing-stamp" aria-hidden="true">
            <span>EST.</span>
            <strong>2023</strong>
            <span>IIIT KOTA</span>
          </div>
        </div>
        <div className="landing-caption">BUILDING USEFUL THINGS, ONE PROJECT AT A TIME <span>↓ SCROLL TO EXPLORE</span></div>
        {children}
      </div>
    </>
  );
};

export default Landing;
