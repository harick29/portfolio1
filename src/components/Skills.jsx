import { motion } from "framer-motion";
import { Code2, PanelsTopLeft, Server, Database, Wrench } from "lucide-react";
const groups = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    items: ["HTML", "CSS", "React.js"],
  },
  {
    title: "Backend",
    icon: Server,
    items: [
      "Spring Boot",
      "Spring MVC",
      "JDBC",
      "Spring Data JPA",
      "REST APIs",
      "Node.js",
      "Express.js",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Tools & Design",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Eclipse", "IntelliJ IDEA", "Figma"],
  },
  {
    title: "Soft Skills",
    icon: Wrench,
    items: [
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Critical Thinking",
      "Adaptability",
      "Time Management",
    ],
  },
];
export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2>
            Technical <span>Arsenal</span>
          </h2>
          <p>
            Technologies I've used across coursework, experiments and personal
            projects.
          </p>
        </div>
        <div className="skills-grid">
          {groups.map((g, i) => (
            <motion.article
              className="skill-card"
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="skill-title">
                <div className={`skill-icon color-${i}`}>
                  <g.icon size={20} />
                </div>
                <h3>{g.title}</h3>
              </div>
              <div className="skill-items">
                {g.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
        <p className="skills-footnote">
          This list reflects my current hands-on learning; I'm continuously
          expanding it.
        </p>
      </div>
    </section>
  );
}
