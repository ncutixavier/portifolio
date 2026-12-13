import { data } from "../services/data";
import Icon from "./Icon";

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="container experience-grid">
        <div className="experience-intro"><p className="eyebrow section-kicker"><span>02 /</span> THE JOURNEY SO FAR</p><h2 id="experience-title">Good work.<br />Great <span className="serif-word">teams.</span></h2><p>I’ve worked with startups and established teams to build products, solve problems, and help other developers grow.</p><a className="text-link" href="https://www.linkedin.com/in/xavier-ncuti-979284197/" target="_blank" rel="noopener noreferrer">More on LinkedIn <Icon size={17} /></a><div className="expertise"><span className="eyebrow">MY TOOLKIT</span><div className="tags">{["React", "Vue.js", "Flutter", "Node.js", "JavaScript", "Tailwind CSS"].map(skill => <span key={skill}>{skill}</span>)}</div></div></div>
        <div className="experience-list">{data.experience.map(item => <article className="experience-item" key={item.id}><div className="experience-top"><span className="experience-number">{item.id}</span><div><a href={item.web} target="_blank" rel="noopener noreferrer"><h3>{item.company}</h3><Icon size={19} /></a><p className="experience-role">{item.title}</p></div>{item.period && <span className="experience-period">{item.period}</span>}</div><p className="experience-description">{item.description}</p><div className="experience-skills">{item.skills.join(" / ")}</div></article>)}</div>
      </div>
    </section>
  );
}
