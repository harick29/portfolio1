import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Bot,
  Dna,
  ShoppingCart,
  ArrowUpRight,
  HeartPulse,
} from "lucide-react";

const projects = [
  {
    n: "01",
    icon: Bot,
    type: "AI AUTOMATION",
    title: "Omni-trix AI Agent",
    desc: "A cross-platform AI assistant concept designed to understand natural-language instructions, support voice-to-text and help automate everyday tasks through connected services.",
    tags: ["React", "Node.js", "Express.js", "OpenAI API", "MongoDB"],
    visual: "agent",
    repo: "https://github.com/harick29/omni-tasker.git",
  },
  {
    n: "02",
    icon: Dna,
    type: "HEALTHCARE · BIOINFORMATICS",
    title: "AI-Powered Drug Repurposing Platform",
    desc: "A decision-support project exploring protein–protein interaction networks, graph-based target analysis, drug ranking and explainable results, with protein structure visualization.",
    tags: [
      "React",
      "Spring Boot",
      "PPI Networks",
      "AlphaFold / PDB",
      "AutoDock Vina",
      "Mol*",
    ],
    visual: "molecule",
    repo: "https://github.com/harick29/AI-Powered-Drug-Repurposing-Platform.git",
  },
  {
    n: "03",
    icon: ShoppingCart,
    type: "FULL-STACK APPLICATION",
    title: "Product & Cart Management",
    desc: "A role-based shopping application with user and admin flows, product management and a cart model connecting customers, products and quantities.",
    tags: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
    visual: "store",
  },
  {
    n: "04",
    icon: HeartPulse,
    type: "HEALTHCARE · BIOINFORMATICS  ",
    title:
      "AI-Driven-Chronic-Disease-Care-Planner-for-Diabetes-and-Hypertension",
    desc: "An AI-powered healthcare platform for diabetes and hypertension management, offering personalized care plans, medication tracking, self-care monitoring, and health insights.",
    tags: ["HTML", "CSS", "JavaScript", "MongoDB"],
    visual: "agent",
    repo: "https://github.com/harick29/ai-driven-chronic-disease-care-planner.git",
  },
];
function Preview({ type, Icon }) {
  return (
    <div className={`project-preview preview-${type}`}>
      <div className="preview-top">
        <span />
        <span />
        <span />
      </div>
      {type === "agent" ? (
        <div className="agent-ui">
          <div className="agent-side">
            <b>omni.</b>
            <i />
            <i />
            <i />
          </div>
          <div className="agent-main">
            <span className="tiny-label">YOUR AI WORKSPACE</span>
            <strong>
              What can I help you
              <br />
              get done today?
            </strong>
            <div className="prompt-line">
              Ask anything… <ArrowUpRight size={14} />
            </div>
            <div className="prompt-pills">
              <i>Research</i>
              <i>Summarize</i>
              <i>Automate</i>
            </div>
          </div>
        </div>
      ) : type === "molecule" ? (
        <div className="molecule-art">
          <div className="mol-ring ring1" />
          <div className="mol-ring ring2" />
          <div className="mol-core" />
          <span className="mol-node node1" />
          <span className="mol-node node2" />
          <span className="mol-node node3" />
          <span className="mol-node node4" />
          <span className="mol-node node5" />
          <span className="mol-node node6" />
          <div className="mol-label">PPI NETWORK · 3D STRUCTURE</div>
        </div>
      ) : (
        <div className="store-ui">
          <div className="store-head">
            PRODUCTS <span>⌕</span>
          </div>
          <div className="store-items">
            <i />
            <i />
            <i />
          </div>
          <div className="store-lines">
            <b />
            <b />
            <b />
          </div>
          <div className="store-cart">
            CART <span>03 ITEMS</span>
          </div>
        </div>
      )}
      <div className="preview-icon">
        <Icon size={19} />
      </div>
    </div>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading left-heading">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            A snapshot of the problems I've explored and the applications I've
            been building.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((p, i) => (
            <motion.article
              className="project-card"
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <Preview type={p.visual} Icon={p.icon} />
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-number">{p.n} / PROJECT</span>
                  <span className="project-type">{p.type}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tag-list">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    <Github size={16} /> Source Code <ArrowUpRight size={14} />
                  </a>
                  <span className="no-demo">Demo link not added</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
