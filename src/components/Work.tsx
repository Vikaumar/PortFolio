import "./styles/Work.css";
import WorkImage from "./WorkImage";

const projects = [
  { title: "Edura", category: "Gamified Learning Platform", description: "A learning platform that turns progress into an engaging, measurable experience.", image: "/images/projects/edura.png", link: "https://github.com/Vikaumar/Edura.LearningApp", liveUrl: "https://earnest-hamster-c54670.netlify.app/Landing/Landing2.html" },
  { title: "Milaap", category: "AI Biometric Reunion Platform", description: "A privacy-minded platform for helping people reconnect through biometric search.", image: "", link: "https://github.com/Vikaumar/Milaap" },
  { title: "Delicia", category: "Real-Time Food Delivery Platform", description: "A complete food delivery experience with live order updates and payments.", image: "/images/projects/delicia.png?v=2", link: "https://github.com/Vikaumar/Delicia", liveUrl: "https://delicia-frontend.vercel.app/" },
  { title: "Prescripto", category: "Full-Stack Web App", description: "A focused web app that connects a polished React interface to a Node backend.", image: "/images/projects/prescripto.png?v=3", link: "https://github.com/Vikaumar/Prescripto", liveUrl: "https://prescripto-peach-theta.vercel.app/" },
  { title: "VidhyaSetu", category: "AI-Powered Smart Education Platform", description: "An AI-assisted study companion for turning learning material into useful guidance.", image: "/images/projects/vidhyasetu.png", link: "https://github.com/Vikaumar/VidhyaSetu" },
  { title: "GTA VI Landing", category: "Frontend Clone", description: "A cinematic landing page recreation built around motion, detail, and atmosphere.", image: "/images/projects/gtavi.png", link: "https://github.com/Vikaumar/GTA-VI" },
  { title: "AuthX", category: "Authentication System", description: "A secure authentication service with sessions, tokens, and fast data access.", image: "/images/projects/authx.png", link: "https://github.com/Vikaumar/AuthX" },
];

const Work = () => (
  <div className="work-section" id="work">
    <div className="work-container section-container">
      <p className="section-kicker">SELECTED PROJECTS / 01—07</p>
      <h2>My <span>Work</span></h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-content">
              <div className="project-info">
                <div className="project-details">
                  <h4>{project.title}</h4>
                  <p className="project-category">{project.category}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-links">
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link" data-cursor="disable">View on GitHub →</a>
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link project-live-link" data-cursor="disable">Live Demo →</a>}
                  </div>
                </div>
              </div>
              <div className="project-image-wrapper">
                {project.image ? <WorkImage image={project.image} alt={project.title} /> : (
                  <div className="project-image-placeholder"><span>{project.title}</span></div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
);

export default Work;
