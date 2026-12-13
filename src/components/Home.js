import Icon from "./Icon";
import { data } from "../services/data";

export default function Home() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-topline"><span className="eyebrow">SOFTWARE DEVELOPER & CO-FOUNDER</span><span className="location"><Icon name="pin" size={14} /> Kigali, Rwanda · Working worldwide</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-intro"><span className="small-wave" aria-hidden="true">✳</span> Hello, I’m Xavier Ncuti.</p>
          <h1 id="hero-title">Thoughtful code.<br />Meaningful<br /><span className="accent">impact.</span><span className="hero-asterisk" aria-hidden="true">✳</span></h1>
          <p className="hero-description">I build web and mobile experiences that turn complex problems into simple, useful products. From the first idea to the final detail.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <Icon name="arrow-down" size={18} /></a><a className="text-link" href="#contact">Let’s build something <Icon size={18} /></a></div>
        </div>
        <div className="hero-aside">
          <div className="identity-art" aria-hidden="true">
            <div className="art-corner art-corner-top" /><div className="art-corner art-corner-bottom" />
            <span className="art-label">IDEAS → CODE → IMPACT</span>
            <div className="art-orbit" /><div className="art-orbit art-orbit-small" />
            <svg className="x-art" viewBox="0 0 240 240" fill="none"><path d="M28 28h68l24 43 24-43h68l-57 92 57 92h-68l-24-43-24 43H28l57-92-57-92Z" fill="currentColor" /><path d="m95 120 25-43 25 43-25 43-25-43Z" fill="#221c19" /></svg>
            <span className="art-coordinate">XN — BUILT WITH PURPOSE</span><span className="art-plus">+</span>
          </div>
          <div className="availability"><span className="status-dot" /><div><strong>Open to good conversations</strong><span>Freelance projects & collaborations</span></div><a href="#contact" aria-label="Get in touch about a project"><Icon /></a></div>
        </div>
      </div>
      <div className="hero-bottom"><p>Developer by craft.<br /><span>Problem solver by nature.</span></p><div className="hero-stat"><strong>{new Date().getFullYear() - 2019}<span>+</span></strong><span>Years of building</span></div><div className="hero-stat"><strong>{data.projects.length.toString().padStart(2, "0")}</strong><span>Selected projects</span></div><a href="#work" className="scroll-link">SCROLL TO EXPLORE <Icon name="arrow-down" size={16} /></a></div>
      <div className="companies"><span className="eyebrow">TEAMS I’VE BUILT WITH</span><div className="company-list"><span className="company-hova">HOVA AI</span><span className="company-andela">andela<span className="accent">.</span></span><span className="company-bongalo">bongalo</span><span className="company-codeland">codeland<span className="accent">/</span></span><span className="company-hepta">HEPTA <small>ANALYTICS</small></span></div></div>
    </section>
  );
}
