import Header from "./components/Header";
import Home from "./components/Home";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Appointment from "./components/Appointment";
import Icon from "./components/Icon";
import { data } from "./services/data";
import useScrollReveal from "./hooks/useScrollReveal";

function App() {
  useScrollReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Home /><Projects /><Experience /><Appointment /><Contact /></main>
      <footer className="site-footer container"><a className="wordmark" href="#home" aria-label="Back to home">ncuti<span className="wordmark-dot">.</span><span className="wordmark-x">x</span></a><p>© {new Date().getFullYear()} Xavier Ncuti. Built with intention.</p><div className="footer-socials">{data.socials.map(social => <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer">{social.label}<Icon size={13} /></a>)}</div><a className="back-top" href="#home" aria-label="Back to top"><Icon name="arrow-up" size={18} /></a></footer>
    </>
  );
}

export default App;
