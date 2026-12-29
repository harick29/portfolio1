import { motion } from "framer-motion";
import { GraduationCap, Award, Code2, Lightbulb } from "lucide-react";
const timeline = [
  {
    date: "2024 — 2028",
    kind: "EDUCATION",
    title: "B.Tech · Computer Science & Engineering",
    place: "Sri Manakula Vinayagar Engineering College",
    text: "Building a foundation in computer science, programming, data structures, databases and software development.",
    icon: GraduationCap,
  },
  {
    date: "LEARNING MILESTONE",
    kind: "CERTIFICATIONS",
    title: "NPTEL & Cisco Learning",
    place: "Online learning and Cisco Networking Academy",
    text: "Completed NPTEL courses in Joy of Computing using Python and Programming with Generative AI, along with Cisco Academy training in Advanced C and CCNA Level 1.",
    icon: Award,
  },
  {
    date: "PROJECT WORK",
    kind: "BUILDING",
    title: "Full-stack & AI-powered Projects",
    place: "Academic and independent development",
    text: "Exploring practical application development through Omni-trix AI Agent, a drug-repurposing intelligence platform and a role-based product and cart application.",
    icon: Code2,
  },
  {
    date: "HACKATHON TRACK",
    kind: "PROBLEM SOLVING",
    title: "Smart India Hackathon Preparation",
    place: "Team Optimous Maxicux",
    text: "Worked around the problem statement on detecting oil spills using satellite imagery and correlating AIS vessel data.",
    icon: Lightbulb,
  },
];
export default function Experience() {
  return (
    <section id="journey" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">LEARNING IN MOTION</p>
          <h2>
            My <span>Journey</span>
          </h2>
          <p>
            Education, learning milestones and projects that are shaping my
            engineering path.
          </p>
        </div>
        <div className="timeline">
          {timeline.map((t, i) => (
            <motion.article
              className={`timeline-item ${i % 2 ? "timeline-left" : ""}`}
              key={t.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="timeline-node">
                <t.icon size={19} />
              </div>
              <div className="timeline-card">
                <div className="timeline-top">
                  <span>{t.date}</span>
                  <small>{t.kind}</small>
                </div>
                <h3>{t.title}</h3>
                <h4>{t.place}</h4>
                <p>{t.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
