import { useEffect, useState } from "react";
import Icon from "./Icon";

const links = [{ label: "Work", id: "work" }, { label: "Experience", id: "experience" }, { label: "Contact", id: "contact" }];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-15% 0px -55% 0px" });
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home" aria-label="Xavier Ncuti, home" onClick={() => setOpen(false)}>ncuti<span className="wordmark-dot">.</span><span className="wordmark-x">x</span></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}><span /><span /></button>
        <nav id="primary-nav" className={`primary-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(({ label, id }) => <a href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined} key={id} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <Icon size={16} /></a>
      </div>
    </header>
  );
}
