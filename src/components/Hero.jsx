import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Sparkles,
  Code2,
  Terminal,
} from "lucide-react";
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};
export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={rise} className="availability">
            <span className="pulse-dot" /> Open to Opportunities{" "}
            <span className="availability-extra">
              · Internships & Entry-level Roles
            </span>
          </motion.div>
          <motion.p variants={rise} className="eyebrow">
            HELLO, I'M
          </motion.p>
          <motion.h1 variants={rise}>
            HARISH <span>R</span>
          </motion.h1>
          <motion.h2 variants={rise}>
            Computer Science Engineer
            <br />
            <em>Full Stack Developer</em>
          </motion.h2>
          <motion.p variants={rise} className="hero-desc">
            I enjoy turning ideas into useful software — from thoughtful web
            experiences to Java-powered applications and AI-assisted solutions.
            Currently learning, building and sharpening my problem-solving
            skills.
          </motion.p>
          <motion.div variants={rise} className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore My Work <ArrowRight size={18} />
            </a>
            <a
              className="btn btn-secondary"
              href="/Harish-R-resume.pdf"
              download
            >
              <Download size={17} /> Download Resume
            </a>
          </motion.div>
          <motion.div variants={rise} className="socials">
            <a
              href="https://github.com/harick29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/harish-r-49a094328/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a href="mailto:radjaharish@gmail.com" aria-label="Email">
              <Mail />
            </a>
            <a
              href="https://leetcode.com/u/harick29/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
            >
              <Code2 />
            </a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="portrait-frame">
            <div className="portrait-inner">
              <div className="portrait-orbit orbit-a" />
              <div className="portrait-orbit orbit-b" />
              <div className="portrait-content">
                <div className="portrait-symbol">HR</div>
                <span className="portrait-caption">BUILD · LEARN · CREATE</span>
              </div>
              <div className="floating-chip chip-top">
                <Sparkles size={16} />
                <span>Curious Mind</span>
              </div>
              <div className="floating-chip chip-bottom">
                <Terminal size={17} />
                <span>Java · Spring Boot · SQL</span>
              </div>
            </div>
          </div>
          <div className="visual-note">
            <Code2 size={15} /> Building with purpose
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span /> Scroll to explore
      </a>
    </section>
  );
}
