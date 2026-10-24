import "./styles/TechStack.css";

const technologyGroups = [
  {
    label: "Build",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "HTML5", "CSS3", "Vite"],
    color: "blue",
  },
  {
    label: "Scale",
    title: "Backend",
    items: ["Node.js", "Express", "Spring Boot", "Django", "FastAPI", "REST APIs", "WebSockets", "Kafka"],
    color: "orange",
  },
  {
    label: "Store",
    title: "Data & Cloud",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Docker", "Git", "Render", "Vercel"],
    color: "yellow",
  },
  {
    label: "Explore",
    title: "AI & Problem Solving",
    items: ["OpenCV", "OpenAI API", "Gemini API", "Python", "C++", "Java", "DSA", "650+ LeetCode"],
    color: "ink",
  },
];

const TechStack = () => {
  return (
    <section className="techstack" id="techstack">
      <div className="techstack-header">
        <div>
          <p className="section-kicker">TOOLS OF THE TRADE / 04</p>
          <h2>
            Built with <span>curiosity.</span>
          </h2>
        </div>
        <p className="techstack-intro">
          A practical toolkit shaped by shipping products, solving problems,
          and learning whatever the next idea demands.
        </p>
      </div>

      <div className="techstack-grid">
        {technologyGroups.map((group, index) => (
          <article className={`tech-card tech-card-${group.color}`} key={group.title}>
            <div className="tech-card-top">
              <span>0{index + 1}</span>
              <span>{group.label}</span>
            </div>
            <h3>{group.title}</h3>
            <div className="tech-list">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
