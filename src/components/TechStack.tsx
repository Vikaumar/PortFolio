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
    items: ["MongoDB", "PostgreSQL", "MySQL", "ClickHouse", "Redis", "Docker", "Git", "Vercel"],
    color: "yellow",
  },
  {
    label: "Explore",
    title: "AI & Problem Solving",
    items: ["OpenCV", "OpenAI API", "Gemini API", "Python", "C++", "Java", "DSA", "800+ LeetCode"],
    color: "ink",
  },
];

const ribbonTokens = [
  "JAVA",
  "PYTHON",
  "SPRING BOOT",
  "REACT.JS",
  "NODE.JS",
  "DJANGO",
  "FASTAPI",
  "CLICKHOUSE",
  "POSTGRESQL",
  "MONGODB",
  "OPENCV",
  "DOCKER",
  "KAFKA",
];

const cadencePattern = [
  1, 2, 0, 3, 4, 2, 1, 3, 4, 2, 0, 2, 3, 4, 1, 2,
  2, 4, 3, 1, 2, 4, 4, 2, 1, 3, 2, 4, 3, 1, 2, 3,
];
const cadenceCells = Array.from({ length: 64 }, (_, i) => cadencePattern[(i * 7 + (i % 5)) % cadencePattern.length]);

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

      <div className="tech-ribbon" aria-label="Technology marquee">
        <div className="tech-ribbon-track">
          {[0, 1].map((dup) => (
            <span className="tech-ribbon-group" key={dup} aria-hidden={dup === 1}>
              {ribbonTokens.map((token) => (
                <span className="tech-ribbon-item" key={`${dup}-${token}`}>
                  {token} <i aria-hidden="true">✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="cadence-panel">
        <div className="cadence-header">
          <span>PROBLEM SOLVING CADENCE // 800+ LEETCODE · 300+ GFG · 150+ CODECHEF</span>
          <span>MAX RATING 1708 (CC) / 1567 (LC)</span>
        </div>
        <div className="cadence-grid" aria-label="Coding practice cadence matrix">
          {cadenceCells.map((level, idx) => (
            <span
              key={idx}
              className={`cadence-cell cadence-level-${level}`}
              title={`${level * 3 + 1} problems solved`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
