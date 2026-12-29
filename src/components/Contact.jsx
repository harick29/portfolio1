import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import { SiLeetcode } from "react-icons/si";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:your.email@example.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <motion.div
          className="contact-copy"
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let's build something <span>meaningful.</span>
          </h2>
          <p className="contact-intro">
            I'm always happy to connect with developers, mentors and teams
            working on interesting ideas. If you'd like to discuss an
            opportunity or collaborate, feel free to reach out.
          </p>
          <div className="contact-methods">
            <a href="mailto:radjaharish@gmail.com">
              <span>
                <Mail />
              </span>
              <div>
                <small>EMAIL</small>
                <strong>radjaharish@gmail.com</strong>
              </div>
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/harish-r-49a094328/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <Linkedin />
              </span>
              <div>
                <small>LINKEDIN</small>
                <strong>harish-r-49a094328</strong>
              </div>
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://github.com/harick29"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <Github />
              </span>
              <div>
                <small>GITHUB</small>
                <strong>github.com/harick29</strong>
              </div>
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://leetcode.com/u/harick29/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <SiLeetcode />
              </span>
              <div>
                <small>LEETCODE</small>
                <strong>leetcode.com/harick29</strong>
              </div>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
        <motion.form
          className="contact-form"
          onSubmit={submit}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="form-heading">
            <span>LET'S TALK</span>
            <h3>Send a message</h3>
          </div>
          <label>
            Your Name
            <input
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={update}
              placeholder="What would you like to discuss?"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              placeholder="Tell me a little about it…"
              rows="4"
              required
            />
          </label>
          <button className="btn btn-primary form-submit" type="submit">
            Send Message <Send size={17} />
          </button>
          <p className="form-note">
            This opens your email app with the message pre-filled. Replace the
            placeholder email before publishing.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
