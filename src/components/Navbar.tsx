import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

// Lenis instance exposed for initialFX
export let lenis: Lenis | null = null;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    // Remove the smooth-wrapper/smooth-content height locking (was needed for ScrollSmoother)
    const wrapper = document.getElementById("smooth-wrapper");
    const content = document.getElementById("smooth-content");
    if (wrapper) wrapper.style.cssText = "";
    if (content) content.style.cssText = "";

    // Create Lenis instance
    lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    // Pause at start (same behaviour as before — initialFX resumes it)
    lenis.stop();

    // Sync Lenis with GSAP ScrollTrigger
    const onScroll = () => ScrollTrigger.update();
    const onTick = (time: number) => {
      lenis!.raf(time * 1000);
    };
    lenis.on("scroll", onScroll);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Nav link click → smooth scroll to section
    const links = document.querySelectorAll(".header ul a");
    const linkHandlers = new Map<HTMLAnchorElement, (event: Event) => void>();
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const onClick = (e: Event) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const el = e.currentTarget as HTMLAnchorElement;
          const section = el.getAttribute("data-href");
          if (section) {
            const target = document.querySelector(section);
            if (target) lenis!.scrollTo(target as HTMLElement, { offset: 0 });
          }
        }
      };
      linkHandlers.set(element, onClick);
      element.addEventListener("click", onClick);
    });

    return () => {
      links.forEach((element) => {
        const handler = linkHandlers.get(element as HTMLAnchorElement);
        if (handler) element.removeEventListener("click", handler);
      });
      lenis?.off("scroll", onScroll);
      lenis?.destroy();
      lenis = null;
      gsap.ticker.remove(onTick);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflowY = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflowY = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <div className={`header ${hasScrolled ? "header-scrolled" : ""}`}>
        <div className="navbar-left">
          <a href="/#" className="navbar-title" data-cursor="disable">
            VK
          </a>
          <button
            type="button"
            className="navbar-cmdk-btn"
            onClick={() => window.dispatchEvent(new CustomEvent("open-cmdk"))}
            aria-label="Open command palette (Ctrl+K)"
            title="Command Menu (Ctrl+K)"
            data-cursor="disable"
          >
            Ctrl K
          </button>
        </div>
        <a
          href="mailto:vikas11ku22@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          vikas11ku22@gmail.com
        </a>

        {/* Desktop nav links */}
        <ul className="nav-desktop">
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#techstack" href="#techstack">
              <HoverLinks text="STACK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>

        {/* Hamburger button (mobile only) */}
        <button
          className={`hamburger ${menuOpen ? "hamburger-active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          data-cursor="disable"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile fullscreen overlay menu */}
      <div
        className={`mobile-nav-overlay ${menuOpen ? "mobile-nav-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-nav-links">
          <li>
            <a href="#about" onClick={handleNavClick}>ABOUT</a>
          </li>
          <li>
            <a href="#work" onClick={handleNavClick}>WORK</a>
          </li>
          <li>
            <a href="#techstack" onClick={handleNavClick}>STACK</a>
          </li>
          <li>
            <a href="#contact" onClick={handleNavClick}>CONTACT</a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className={`nav-fade ${hasScrolled ? "nav-fade-active" : ""}`}></div>
    </>
  );
};

export default Navbar;
