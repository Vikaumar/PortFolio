import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  // Scroll-scrubbed word illumination for .para (works cleanly on all viewports)
  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.scrollTrigger?.kill();
      para.anim.kill();
      para.split?.revert();
    }

    para.split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    const isMobile = window.innerWidth <= 767;
    para.anim = gsap.fromTo(
      para.split.words,
      { opacity: 0.22, color: "#7a8896" },
      {
        opacity: 1,
        color: "#f3f0e8",
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: para.closest(".about-section") || para,
          start: isMobile ? "top 82%" : "top 75%",
          end: isMobile ? "center 45%" : "center 52%",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  if (window.innerWidth < 900) return;

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.scrollTrigger?.kill();
      title.anim.kill();
      title.split?.revert();
    }
    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });
}
