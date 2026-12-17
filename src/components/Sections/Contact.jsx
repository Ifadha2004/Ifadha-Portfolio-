import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiCopy } from "react-icons/fi";
import ContactForm from "../ContactMe/ContactForm/ContactForm";
import Magnetic from "../ui/Magnetic";
import { LineReveal, Reveal } from "../ui/Reveal";

const EMAIL = "ifadhaimran04@gmail.com";

const LINKS = [
  { icon: <MdEmail />, label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <FaLinkedin />, label: "LinkedIn", text: "linkedin.com/in/ifadha-imran", href: "https://www.linkedin.com/in/ifadha-imran-016291369" },
  { icon: <FaGithub />, label: "GitHub", text: "github.com/Ifadha2004", href: "https://github.com/Ifadha2004" },
  { icon: <FaWhatsapp />, label: "WhatsApp", text: "+971 56 482 3989", href: "https://wa.me/971564823989" },
];

export default function Contact() {
  const [toast, setToast] = useState("");

  useEffect(() => {
    const on = (e) => { setToast(e.detail); setTimeout(() => setToast(""), 1800); };
    window.addEventListener("toast", on);
    return () => window.removeEventListener("toast", on);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      window.dispatchEvent(new CustomEvent("toast", { detail: "Email copied to clipboard" }));
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal><div className="eyebrow">07 — Contact</div></Reveal>
        <LineReveal className="contact-big" as="h2" lines={["Let’s build", "something"]} gradientLast />
        <Reveal delay={0.3}>
          <Magnetic strength={0.15}>
            <button className="contact-email" onClick={copy} data-cursor="Copy">
              {EMAIL} <FiCopy /> <small>click to copy</small>
            </button>
          </Magnetic>
        </Reveal>

        <div className="contact-grid">
          <div>
            <Reveal><p className="lead" style={{ marginBottom: "1.6rem" }}>
              Open to new roles, collaborations and technical consultations — especially around
              full-stack products, data science and AI. Tell me what you’re building.
            </p></Reveal>
            <div className="socials">
              {LINKS.map((l, i) => (
                <Reveal key={l.label} delay={i * 0.07}>
                  <a className="glass social" href={l.href} target="_blank" rel="noreferrer">
                    <span className="ico">{l.icon}</span>
                    <span className="t"><small>{l.label}</small><span>{l.text}</span></span>
                    <FiArrowUpRight className="go" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="glass form-card">
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div className="copied-toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
