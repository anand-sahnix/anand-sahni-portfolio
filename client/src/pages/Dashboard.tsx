import { useEffect, useState } from 'react';
import '../App.css';

const skills = {
  Languages: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'],
  'Web development': ['React', 'Node.js', 'Express', 'MongoDB'],
  'AI & emerging tech': ['Generative AI', 'RAG', 'AI Agents'],
};

const projects = [
  { name: 'AI Mock Interview Platform', type: 'AI · Full stack', description: 'An AI-powered platform for practicing interviews and building confidence.' },
  { name: 'Red Thread', type: 'PROJECT', description: 'Project details coming soon.' },
  { name: 'TradeIQ', type: 'PROJECT', description: 'Project details coming soon.' },
  { name: 'RAG HR Chatbot', type: 'GENERATIVE AI · RAG', description: 'A retrieval augmented generation chatbot for HR.' },
  { name: 'AlphaDesk', type: 'PROJECT', description: 'Project details coming soon.' },
];

const links = {
  github: 'https://github.com/anand-sahnix',
  linkedin: 'https://linkedin.com/in/anand-kumar-sahni',
};

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <main className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Anand Kumar Sahni, home">AKS<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {[['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Education', '#education']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</button>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1>Building ideas<br />into <span className="accent-text">real things.</span></h1>
          <p className="hero-intro">Hey, I&apos;m <strong>Anand Kumar Sahni</strong> — a B.Tech CSE student, full stack developer, and AI enthusiast who loves creating useful experiences with code.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
            <a className="button button-quiet" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-socials"><a href={links.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a><i /> <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></div>
        </div>
        <div className="hero-art" aria-label="Decorative abstract gradient artwork" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orb"><span>AK</span></div>
          <span className="art-label label-top">CREATIVE<br />DEVELOPER</span><span className="art-label label-bottom">CODE × CURIOSITY</span>
          <span className="art-star star-one">✳</span><span className="art-star star-two">✳</span>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="content-section about-section" id="about">
        <div className="section-heading"><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2>Curious by nature.<br /><span className="muted-heading">Builder by choice.</span></h2></div>
        <div className="about-copy"><p>I&apos;m a Computer Science undergraduate who enjoys turning complex problems into simple, thoughtful products. My interests sit at the intersection of full stack development and artificial intelligence.</p><p>From crafting web experiences to exploring RAG systems and AI agents, I&apos;m always learning, experimenting, and looking for the next idea worth building.</p><div className="about-facts"><div><strong>B.Tech</strong><span>Computer Science & Engineering</span></div><div><strong>Full stack + AI</strong><span>Areas I love working in</span></div></div></div>
      </section>

      <section className="content-section skills-section" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / MY TOOLKIT</p><h2>Skills &amp; <span className="muted-heading">technologies.</span></h2></div>
        <div className="skill-groups">{Object.entries(skills).map(([group, items], index) => <div className="skill-group" key={group}><div className="skill-group-title"><span>0{index + 1}</span><h3>{group}</h3></div><div className="skill-tags">{items.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div></div>)}</div>
      </section>

      <section className="content-section projects-section" id="projects">
        <div className="section-heading projects-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Things I&apos;ve <span className="muted-heading">built.</span></h2></div><p className="section-aside">A collection of ideas brought to life through code, curiosity, and a little bit of persistence.</p></div>
        <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-card-${index + 1}`} key={project.name}><div className="project-card-top"><span className="project-index">0{index + 1}</span><span className="project-arrow" aria-hidden="true">↗</span></div><div className="project-mark" aria-hidden="true">{['✳', '◈', '⌁', '◎', '▤'][index]}</div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p></article>)}</div>
      </section>

      <section className="content-section experience-section" id="experience">
        <div className="section-heading"><p className="eyebrow">04 / WHERE I&apos;VE GROWN</p><h2>Experience &amp; <span className="muted-heading">leadership.</span></h2></div>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><p>TEAM Member</p><span>EPAM × LNCT</span></div><div className="timeline-detail"><h3>Team Quantum Member</h3><p>EPAM × LNCT</p></div><span className="timeline-number">01</span></article>
          <article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><p>EXPERIENCE</p><span>HACKVEDA</span></div><div className="timeline-detail"><h3>HackVeda</h3><p>HackVeda experience</p></div><span className="timeline-number">02</span></article>
        </div>
      </section>

      <section className="content-section recognition-section">
        <div className="recognition-copy"><p className="eyebrow">05 / A PROUD MOMENT</p><h2>Small milestones.<br /><span className="muted-heading">Big motivation.</span></h2></div>
        <div className="achievement-card"><span className="achievement-spark">✳</span><div><p className="project-type">COMPETITIVE PROGRAMMING</p><h3>IICPC CodeFest 2026</h3><p>Rank <strong>4122</strong></p></div><span className="achievement-badge">RANK<br /><b>4122</b></span></div>
      </section>

      <section className="content-section education-section" id="education">
        <div className="section-heading"><p className="eyebrow">06 / THE FOUNDATION</p><h2>Education.</h2></div>
        <article className="education-card"><div className="education-icon">✳</div><div><p className="project-type">UNDERGRADUATE DEGREE</p><h3>B.Tech in Computer Science &amp; Engineering</h3><p>Building a strong foundation in computing, software development, and problem solving.</p></div><span className="education-arrow">↗</span></article>
      </section>

      <section className="contact-section" id="contact"><p className="eyebrow">HAVE A GOOD IDEA?</p><h2>Let&apos;s make<br />something <span>matter.</span></h2><p className="contact-intro">Have a project in mind, or want to talk tech? I&apos;d love to hear from you.</p><div className="contact-actions"><a className="button button-light" href={links.linkedin} target="_blank" rel="noreferrer">Say hello on LinkedIn <span aria-hidden="true">↗</span></a><a className="button button-outline" href={links.github} target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a></div></section>

      <footer className="site-footer"><a className="wordmark" href="#home">AKS<span>.</span></a><p>Designed &amp; built by Anand Kumar Sahni</p><div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}

export default Dashboard;
