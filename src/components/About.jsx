import { motion } from "framer-motion";
import { GraduationCap, Layers3, Target, ArrowUpRight } from "lucide-react";
const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    text: "B.Tech in Computer Science & Engineering at Sri Manakula Vinayagar Engineering College.",
  },
  {
    icon: Layers3,
    title: "Technical Interests",
    text: "Java development, full-stack engineering, databases, problem-solving and AI applications.",
  },
  {
    icon: Target,
    title: "Career Goal",
    text: "Grow into a dependable software engineer by building practical products and strong fundamentals.",
  },
];
export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>
          <h2>
            About <span>Me</span>
          </h2>
          <p>
            Engineering ideas into experiences that are useful, intuitive and
            built to last.
          </p>
        </div>
        <div className="about-layout">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="about-mark">“</div>
            <h3>
              Curiosity drives me.
              <br />
              <span>Code brings ideas to life.</span>
            </h3>
            <p>
              I'm Harish, a Computer Science and Engineering student who likes
              understanding how things work and using technology to solve real
              problems. My learning journey spans Java, web development, backend
              systems and databases.
            </p>
            <p>
              I value consistency, clear thinking and learning by building.
              Whether I'm working on a full-stack application or exploring an
              AI-powered idea, I focus on understanding the problem first and
              improving the solution step by step.
            </p>
            <a className="text-link" href="#projects">
              Explore selected work <ArrowUpRight size={16} />
            </a>
          </motion.div>
          <div className="about-cards">
            {cards.map((c, i) => (
              <motion.article
                className="info-card"
                key={c.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <div className="info-icon">
                  <c.icon size={21} />
                </div>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
