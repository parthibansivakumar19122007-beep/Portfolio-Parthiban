import { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaBars, FaXmark } from "react-icons/fa6";
import profileImg from "../assets/profile.jpg";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}
      style={{
        backgroundColor: scrolled ? "rgba(7, 8, 12, 0.94)" : "rgba(8, 9, 14, 0.85)",
        color: "#ffffff",
      }}
    >
      <nav className="navbar" style={{ background: "transparent", backgroundColor: "transparent" }}>
        <a href="#home" className="logo" aria-label="PARTHIBAN S Portfolio">
          <div className="logo-avatar-wrapper">
            <img src={profileImg} alt="PARTHIBAN S" className="logo-avatar" />
          </div>
          <span className="logo-title">
            PARTHIBAN S<span className="logo-dot">.</span>
          </span>
        </a>

        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          {navItems.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={isActive ? "active-link" : ""}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            );
          })}

          <div className="nav-mobile-socials">
            <a
              href="mailto:parthibansivakumar19122007@gmail.com"
              aria-label="Send Email"
              title="parthibansivakumar19122007@gmail.com"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://github.com/parthibansivakumar19122007-beep"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/parthiban-s-5978b4419/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="nav-right">
          <div className="nav-social-icons">
            <a
              href="mailto:parthibansivakumar19122007@gmail.com"
              aria-label="Send Email"
              className="nav-icon-link"
              title="parthibansivakumar19122007@gmail.com"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://github.com/parthibansivakumar19122007-beep"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="nav-icon-link"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/parthiban-s-5978b4419/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="nav-icon-link"
            >
              <FaLinkedin />
            </a>
          </div>

          <a href="#contact" className="nav-cta-btn">
            Let's Talk
          </a>

          <button
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;