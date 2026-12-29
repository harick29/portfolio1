import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
const nav = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <a className="brand" href="#home">
          HR<span>.</span>
        </a>
        <p>
          Learning continuously. Building thoughtfully.{" "}
          <span>Growing through code.</span>
        </p>
        <div className="footer-links">
          {nav.map(([n, id]) => (
            <a href={`#${id}`} key={id}>
              {n}
            </a>
          ))}
        </div>
        <div className="footer-social">
          <a href="https://github.com/harick29" aria-label="GitHub">
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/harish-r-49a094328/"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a href="mailto:radjaharish@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Harish R. All rights reserved.</span>
        <a href="#home">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
