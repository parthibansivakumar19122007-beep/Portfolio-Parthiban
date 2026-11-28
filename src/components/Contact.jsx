import { useState } from "react";
import { FaEnvelope, FaLinkedin, FaGithub, FaCopy, FaCheck } from "react-icons/fa6";

const currentYear = new Date().getFullYear();
const EMAIL_ADDRESS = "parthibansivakumar19122007@gmail.com";

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="section section-container">
      <div className="contact-card">
        <p className="section-label">04 — CONTACT</p>

        <h2 className="section-title">
          Let's Build Something
          <br />
          <span className="gradient-text">Amazing Together.</span>
        </h2>

        <p>
          Interested in connecting, collaborating, or discussing
          AI and software development?
        </p>

        <div className="contact-buttons">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="btn btn-primary btn-email"
            title="Send an email to Parthiban S."
          >
            <FaEnvelope style={{ fontSize: "15px" }} />
            Email Me ↗
          </a>

          <a
            href="https://www.linkedin.com/in/parthiban-s-5978b4419/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <FaLinkedin style={{ fontSize: "15px" }} />
            Connect on LinkedIn ↗
          </a>

          <a
            href="https://github.com/parthibansivakumar19122007-beep"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <FaGithub style={{ fontSize: "15px" }} />
            Connect on GitHub ↗
          </a>
        </div>

        <div className="contact-email-box">
          <span className="email-label">Email:</span>
          <a href={`mailto:${EMAIL_ADDRESS}`} className="email-address-text">
            {EMAIL_ADDRESS}
          </a>
          <button
            type="button"
            className={`email-copy-btn ${copied ? "copied" : ""}`}
            onClick={handleCopyEmail}
            aria-label="Copy email address to clipboard"
            title="Copy email address"
          >
            {copied ? (
              <>
                <FaCheck style={{ color: "#34d399", fontSize: "12px" }} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <FaCopy style={{ fontSize: "12px" }} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <footer className="footer">
        <p>
          © {currentYear} Parthiban S.
        </p>

        <a href="#home">Back to Top ↑</a>
      </footer>
    </section>
  );
}

export default Contact;