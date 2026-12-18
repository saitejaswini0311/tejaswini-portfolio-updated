
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  profile,
  projects,
  experiences,
  skills,
  education,
  certifications
} from './data';
import { RESUME_URL } from './resume-config';
import './styles.css';

const leetcodeUser = 'Tejaswini_edara';

const nav = [
  ['About', '#about'],
  ['Academics', '#academics'],
  ['Projects', '#projects'],
  ['LeetCode', '#leetcode'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact']
];

const tags = (arr) => (
  <div className="tags">
    {arr.map(x => <span key={x}>{x}</span>)}
  </div>
);

function App() {
  const [menu, setMenu] = React.useState(false);

  return (
    <>
      <header className="topbar">
        <a className="logo" href="#home">Tejaswini</a>

        <nav className={menu ? 'open' : ''}>
          {nav.map(([t, l]) => (
            <a onClick={() => setMenu(false)} key={t} href={l}>
              {t}
            </a>
          ))}
        </nav>

        <a className="button small" href={RESUME_URL} target="_blank" rel="noreferrer">
          Resume ↗
        </a>

        <button
          className="hamburger"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <p>Hello hello! 👋 I’m</p>
          <h1>EDARA SAI TEJASWINI</h1>

          <p className="hero-description">
            Computer Science undergraduate at{' '}
            <strong>SRM AP University</strong>, passionate about{' '}
            <mark>Software Development</mark>,{' '}
            <mark>Full-Stack Engineering</mark>, and{' '}
            <mark>AI-powered applications</mark> — building practical
            solutions to real-world problems.
          </p>

          <div className="actions">
            <a className="button pink" href={RESUME_URL} target="_blank" rel="noreferrer">
              View My Resume ↗
            </a>
            <a className="button" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="button" href="#leetcode">
              LeetCode ↗
            </a>
          </div>
        </section>

        <div className="ticker">
          <div>
            {[...skills.flatMap(s => s.items), ...skills.flatMap(s => s.items)]
              .map((t, i) => <span key={i}>✦ {t} </span>)}
          </div>
        </div>

        <section id="about" className="section about">
          <h2><span>About Me</span></h2>

          <div className="about-grid">
            <div>
              <p>
                I’m a B.Tech Computer Science student at{' '}
                <strong>SRM AP University (Class of 2027)</strong>,
                with hands-on experience in full-stack development,
                Python applications and AI-powered solutions.
              </p>

              <p>
                My foundation includes{' '}
                <strong>
                  Python, Data Structures, Algorithms, DBMS, OOP and REST APIs.
                </strong>{' '}
                I enjoy developing useful, maintainable applications and
                learning new technologies.
              </p>

              <div className="pills">
                <span>🎓 CGPA 8.35 / 10</span>
                <span>💻 3 Featured Projects</span>
                <span>☕ Oracle Java Certified</span>
              </div>
            </div>

            <article className="card experience-card">
              <h3>Experience</h3>
              {experiences.map(e => (
                <div className="experience" key={e.role}>
                  <h4>{e.role}</h4>
                  <p className="muted">{e.org} · {e.date}</p>
                  <ul>
                    {e.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              ))}
            </article>
          </div>
        </section>

        <section id="academics" className="section bordered">
          <h2><span>Academics</span></h2>

          <article className="card feature">
            <div>
              <h3>{education[0].degree}</h3>
              <strong>{education[0].school}</strong>
              <p>
                {education[0].date} · <strong>{education[0].score}</strong>
              </p>
            </div>
            <div>
              <h4>Core Coursework</h4>
              {tags([
                'Data Structures & Algorithms',
                'Object-Oriented Programming',
                'DBMS',
                'REST APIs'
              ])}
            </div>
          </article>

          <div className="skill-grid">
            {skills.map(s => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                {tags(s.items)}
              </article>
            ))}
          </div>

          <div className="other-education">
            {education.slice(1).map(e => (
              <article className="card" key={e.school}>
                <h3>{e.school}</h3>
                <p>{e.degree} · {e.date}</p>
                <strong>{e.score}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section bordered">
          <h2><span>Featured Projects</span></h2>
          <div className="projects">
            {projects.map(p => (
              <article className="card project" key={p.name}>
                <h3>{p.name}</h3>
                <span className="year">{p.year}</span>
                {tags(p.tags)}
                <ul>
                  {(p.bullets || [p.description]).map(b => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a className="button" href={p.github} target="_blank" rel="noreferrer">
                  View Code ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="leetcode" className="section bordered">
          <h2><span>LeetCode Stats</span></h2>
          <div className="leetcode-grid">
            <article className="card">
              <h3>Coding Practice</h3>
              <p>
                Explore my problem-solving progress, algorithms,
                and data structures practice.
              </p>
              {leetcodeUser ? (
                <a
                  className="button"
                  href={'https://leetcode.com/u/' + leetcodeUser}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit my LeetCode profile ↗
                </a>
              ) : (
                <p className="muted">
                  Add your LeetCode username in src/main.jsx.
                </p>
              )}
            </article>

            <article className="card stats-card">
              {leetcodeUser ? (
                <img
                  alt="LeetCode statistics"
                  src={
                    'https://leetcard.jacoblin.cool/' +
                    encodeURIComponent(leetcodeUser) +
                    '?theme=light&font=Inter'
                  }
                />
              ) : (
                <div className="empty-stats">
                  LeetCode profile stats will appear here once configured.
                </div>
              )}
            </article>
          </div>
        </section>

        <section id="certifications" className="section bordered">
          <h2><span>Certifications & Achievements</span></h2>
          <div className="cert-grid">
            {certifications.map(c => (
              <article className="card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
                <p className="muted">{c.date}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact bordered">
          <h2><span>Let's Talk!</span></h2>
          <p>
            Whether it’s an internship, a collaboration, or just to say hi —
            my inbox is always open.
          </p>

          <a className="email" href={'mailto:' + profile.email}>
            {profile.email}
          </a>

          <p>📞 {profile.phone}</p>

          <div className="actions">
            <a className="button pink" href={'mailto:' + profile.email}>
              Say Hello 👋
            </a>
            <a className="button" href={RESUME_URL} target="_blank" rel="noreferrer">
              Download Resume ↗
            </a>
          </div>

          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            {leetcodeUser && (
              <a
                href={'https://leetcode.com/u/' + leetcodeUser}
                target="_blank"
                rel="noreferrer"
              >
                LeetCode
              </a>
            )}
          </div>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} Edara Sai Tejaswini · Built with React
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
