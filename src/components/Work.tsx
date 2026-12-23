import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";
import WorkImage from "./WorkImage";

interface Project {
  index: string;
  title: string;
  category: string;
  description: string;
  metric: string;
  tone: "teal" | "cream" | "orange" | "yellow";
  image?: string;
  stats?: { value: string; label: string }[];
  tags?: string[];
  link: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    index: "01",
    title: "Edura",
    category: "Gamified Learning Platform",
    description: "A learning platform that turns progress into an engaging, measurable experience.",
    metric: "+30% RETENTION",
    image: "/images/projects/edura.png",
    tone: "teal",
    link: "https://github.com/Vikaumar/Edura.LearningApp",
    liveUrl: "https://earnest-hamster-c54670.netlify.app/Landing/Landing2.html",
  },
  {
    index: "02",
    title: "Milaap",
    category: "AI Biometric Reunion Platform",
    description: "A privacy-minded platform for helping people reconnect through biometric search.",
    metric: "92%+ MATCH",
    image: "/images/projects/milaap.jpg",
    tone: "cream",
    link: "https://github.com/Vikaumar/Millaaap",
    liveUrl: "https://milaap-biometric.onrender.com",
  },
  {
    index: "03",
    title: "Delicia",
    category: "Real-Time Food Delivery Platform",
    description: "A complete food delivery experience with live order updates and payments.",
    metric: "LIVE DEPLOY",
    image: "/images/projects/delicia.png?v=2",
    tone: "orange",
    link: "https://github.com/Vikaumar/Delicia",
    liveUrl: "https://delicia-frontend.vercel.app/",
  },
  {
    index: "04",
    title: "Prescripto",
    category: "Full-Stack Web App",
    description: "A focused web app that connects a polished React interface to a Node backend.",
    metric: "LIVE DEPLOY",
    image: "/images/projects/prescripto.png?v=3",
    tone: "yellow",
    link: "https://github.com/Vikaumar/Prescripto",
    liveUrl: "https://prescripto-peach-theta.vercel.app/",
  },
  {
    index: "05",
    title: "VidhyaSetu",
    category: "AI-Powered Smart Education Platform",
    description: "An AI-assisted study companion for turning learning material into useful guidance.",
    metric: "SUB-SEC SQL",
    image: "/images/projects/vidhyasetu.png",
    tone: "teal",
    link: "https://github.com/Vikaumar/VidhyaSetu",
  },
  {
    index: "06",
    title: "Climate Risk Velocity",
    category: "Major Project / EVT-Clustering",
    description: "Extreme Value Theory and K-Means clustering on 14+ years of market data.",
    metric: "69% PRECISION",
    tone: "cream",
    stats: [
      { value: "69%", label: "Precision" },
      { value: "51d", label: "Lead Time" },
      { value: "3.5k+", label: "Records" },
    ],
    tags: ["Python", "EVT", "K-Means", "Vercel"],
    link: "https://github.com/Vikaumar/MajorProject",
    liveUrl: "https://major-project-gules-kappa.vercel.app/",
  },
];

const Work = () => {
  const [viewMode, setViewMode] = useState<"ledger" | "grid">("ledger");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const coords = useRef({ targetX: -999, targetY: -999, curX: -999, curY: -999 });

  useEffect(() => {
    if (viewMode !== "ledger" || !hoveredProject) return;
    let rafId = 0;

    const tick = () => {
      const { targetX, targetY } = coords.current;
      coords.current.curX += (targetX - coords.current.curX) * 0.18;
      coords.current.curY += (targetY - coords.current.curY) * 0.18;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${coords.current.curX}px, ${coords.current.curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, hoveredProject]);

  const switchView = (mode: "ledger" | "grid") => {
    if (mode === viewMode) return;
    setHoveredProject(null);
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (doc.startViewTransition) {
      doc.startViewTransition(() => setViewMode(mode));
    } else {
      setViewMode(mode);
    }
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const tx = Math.min(e.clientX + 26, window.innerWidth - 344);
    const ty = Math.max(16, Math.min(e.clientY - 90, window.innerHeight - 196));
    coords.current.targetX = tx;
    coords.current.targetY = ty;
    if (coords.current.curX < -500) {
      coords.current.curX = tx;
      coords.current.curY = ty;
    }
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-header-row">
          <div>
            <p className="section-kicker">SELECTED PROJECTS / 01—06</p>
            <h2>My <span>Work</span></h2>
          </div>
          <div className="work-view-toggle" role="group" aria-label="Project view mode">
            <button
              type="button"
              className={viewMode === "ledger" ? "is-active" : ""}
              onClick={() => switchView("ledger")}
              data-cursor="disable"
            >
              Editorial Ledger
            </button>
            <button
              type="button"
              className={viewMode === "grid" ? "is-active" : ""}
              onClick={() => switchView("grid")}
              data-cursor="disable"
            >
              Poster Grid
            </button>
          </div>
        </div>

        <div className="work-stage">
          {viewMode === "ledger" ? (
            <div className="ledger" onPointerLeave={() => setHoveredProject(null)}>
              {projects.map((project) => (
                <div
                  className="ledger-row"
                  key={project.title}
                  onPointerEnter={(e) => {
                    handleRowPointerMove(e);
                    setHoveredProject(project);
                  }}
                  onPointerMove={handleRowPointerMove}
                >
                  <span className="ledger-num">{project.index}</span>
                  <a
                    href={project.liveUrl || project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="ledger-title-link"
                    data-cursor="disable"
                  >
                    {project.title}
                  </a>
                  <span className="ledger-cat">{project.category}</span>
                  <span className="ledger-metric">{project.metric}</span>
                  <div className="ledger-actions">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="ledger-icon-btn"
                      aria-label={`${project.title} on GitHub`}
                      title="View on GitHub"
                      data-cursor="disable"
                    >
                      <FaGithub aria-hidden="true" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ledger-icon-btn ledger-icon-btn--live"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                        data-cursor="disable"
                      >
                        <MdArrowOutward aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <article className={`project-card project-tone-${project.tone}`} key={project.title}>
                  <div className="project-card-top">
                    <span>{project.index}</span>
                    <span>{project.category}</span>
                  </div>

                  {project.image ? (
                    <div className="project-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} link={project.liveUrl || project.link} />
                    </div>
                  ) : (
                    <a
                      href={project.liveUrl || project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-poster-plate"
                      aria-label={`Open ${project.title}`}
                      data-cursor="disable"
                    >
                      <div className="poster-plate-stats">
                        {project.stats?.map((stat) => (
                          <div className="poster-plate-stat" key={stat.label}>
                            <strong>{stat.value}</strong>
                            <span>{stat.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="poster-plate-tags">
                        {project.tags?.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </a>
                  )}

                  <div className="project-card-body">
                    <h4>{project.title}</h4>
                    <p className="project-description">{project.description}</p>
                    <div className="project-footer">
                      <span className="project-meta">{project.liveUrl ? "Live & Source" : "Source"}</span>
                      <div className="project-links">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                          aria-label={`${project.title} on GitHub`}
                          title="View on GitHub"
                          data-cursor="disable"
                        >
                          <FaGithub aria-hidden="true" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link project-live-link"
                            aria-label={`${project.title} live demo`}
                            title="Live Demo"
                            data-cursor="disable"
                          >
                            <MdArrowOutward aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Cursor-Tracked Preview (Ledger Mode) */}
      <div
        ref={previewRef}
        className={`ledger-preview ${viewMode === "ledger" && hoveredProject ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        {hoveredProject?.image ? (
          <img src={hoveredProject.image} alt={hoveredProject.title} />
        ) : hoveredProject ? (
          <div className="ledger-preview-plate">
            <span>{hoveredProject.index} // MAJOR PROJECT</span>
            <strong>{hoveredProject.title}</strong>
            <div className="ledger-preview-metrics">
              {hoveredProject.stats?.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Work;
