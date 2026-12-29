import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";
const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Journey", "journey"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      links.forEach(([, id]) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 150) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = () => setOpen(false);
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home" onClick={go}>
          HR<span>.</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, id]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={`#${id}`}
              onClick={go}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={go}>
            Let’s Talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}
