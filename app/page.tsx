import Image from "next/image";
import Background from "@/components/Background";
import CopyEmail from "@/components/CopyEmail";
import Nav from "@/components/Nav";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import {
  CountUp,
  FadeUp,
  Magnetic,
  Parallax,
  Reveal,
  RotatingText,
  ScrollProgress,
  SplitName,
  Spotlight,
  Stagger,
  StaggerItem,
  TimelineTrack,
} from "@/components/motion";
import { awards, experience, featured, marquee, profile, projects, roles, skills, stats } from "@/lib/data";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function SectionHead({ eyebrow, children, id }: { eyebrow: string; children: React.ReactNode; id?: string }) {
  return (
    <Reveal className="section-head" id={id ? `${id}-head` : undefined}>
      <p className="eyebrow">
        <span className="eyebrow-line" />
        {eyebrow}
      </p>
      <h2 className="section-title">{children}</h2>
    </Reveal>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PosArt() {
  return (
    <div className="mock pos">
      <div className="mock-bar"><i /><i /><i /><span className="mono">pos.mirakey / checkout</span></div>
      <div className="pos-grid">
        <div className="pos-items">{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ animationDelay: `${i * 0.25}s` }} />)}</div>
        <div className="pos-cart">
          <em /><em /><em />
          <div className="pos-total"><small>Total</small><strong className="mono">$128.40</strong></div>
          <b className="pos-pay">Charge</b>
        </div>
      </div>
    </div>
  );
}

function DashArt() {
  return (
    <div className="mock dash">
      <div className="mock-bar"><i /><i /><i /><span className="mono">portal / dashboard</span></div>
      <div className="dash-cards">
        <span><small>Pending</small><b>128</b></span>
        <span><small>Approved</small><b>2.4k</b></span>
        <span><small>Volume</small><b>$1.2M</b></span>
      </div>
      <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="dash-chart">
        <defs>
          <linearGradient id="dg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,55 25,48 50,52 75,30 100,36 125,20 150,26 175,10 200,14 V70 H0Z" fill="url(#dg)" />
        <polyline className="dash-line" fill="none" stroke="currentColor" strokeWidth="2" points="0,55 25,48 50,52 75,30 100,36 125,20 150,26 175,10 200,14" />
      </svg>
      <div className="dash-rows"><i /><i /><i /></div>
    </div>
  );
}

function ErpArt() {
  return (
    <div className="mock erp">
      <div className="mock-bar"><i /><i /><i /><span className="mono">ems / orders</span></div>
      <div className="erp-body">
        <div className="erp-side">{Array.from({ length: 7 }, (_, i) => <span key={i} className={i === 2 ? "on" : ""} />)}</div>
        <div className="erp-main">
          <div className="erp-kpis">
            <span><small>Orders</small><b>1,284</b></span>
            <span><small>Revenue</small><b>৳4.8M</b></span>
          </div>
          <div className="erp-table">
            {["Delivered", "Pending", "Shipped", "Delivered", "Returned"].map((st, i) => (
              <div key={i} className="erp-row" style={{ animationDelay: `${i * 0.12}s` }}>
                <i /><i /><em className={`st st-${st.toLowerCase()}`}>{st}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectLinks({ live, repo }: { live?: string; repo?: string }) {
  if (!live && !repo) return null;
  return (
    <div className="project-links">
      {live && (
        <a className="btn btn-primary btn-sm" href={live} target="_blank" rel="noopener">
          <span className="live-dot" /> Live site <Arrow />
        </a>
      )}
      {repo && (
        <a className="btn btn-outline btn-sm" href={repo} target="_blank" rel="noopener">
          <GitHubIcon /> Code
        </a>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Nav />

      <main id="top">
        {/* ============ HERO ============ */}
        <section className="hero wrap">
          <div className="hero-text">
            <FadeUp delay={0.05}>
              <span className="status">
                <span className="dot" />
                Available for new opportunities
              </span>
            </FadeUp>

            <SplitName text="Rafat Ahmed" />

            <FadeUp delay={0.65}>
              <p className="hero-sub">
                Software engineer building <RotatingText words={roles} />
              </p>
            </FadeUp>

            <FadeUp delay={0.8}>
              <p className="lead">
                Full-stack engineer at <strong>Resonian INC</strong>, New York (remote). I design and ship production
                software with React, Next.js, Node.js and Firebase, from API architecture and analytics dashboards to
                retail point-of-sale systems.
              </p>
            </FadeUp>

            <FadeUp delay={0.95} className="cta">
              <Magnetic>
                <a className="btn btn-primary" href="#projects">
                  View my work <Arrow />
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-outline" href={`mailto:${profile.email}`}>
                  Get in touch
                </a>
              </Magnetic>
              <div className="socials">
                <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.35} className="hero-visual">
            <div className="portrait">
              <div className="portrait-glow" />
              <div className="portrait-frame">
                <Image src="/assets/rafat-ahmed-portrait.jpg" alt="Portrait of Rafat Ahmed" width={400} height={400} priority />
              </div>
              <span className="chip chip-1">⚛ React</span>
              <span className="chip chip-2">▲ Next.js</span>
              <span className="chip chip-3">⬢ Node.js</span>
              <span className="chip chip-4">TS</span>
            </div>
          </FadeUp>

          <a href="#about" className="scroll-cue" aria-label="Scroll to content">
            <span />
          </a>
        </section>

        {/* ============ MARQUEE ============ */}
        <div className="marquee" aria-label="Technologies">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} aria-hidden={i >= marquee.length}>
                {t}
                <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* ============ STATS ============ */}
        <section className="wrap">
          <Stagger className="stats">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="stat">
                <b>{s.num !== undefined ? <CountUp to={s.num} prefix={s.prefix} suffix={s.suffix} /> : s.text}</b>
                <span>{s.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* ============ ABOUT ============ */}
        <section id="about" className="wrap section">
          <SectionHead eyebrow="About">
            Engineering with <em>care</em> for the people who use it.
          </SectionHead>
          <div className="about">
            <Reveal className="about-copy">
              <p>
                I&apos;m a software engineer focused on crafting <strong>scalable, reliable and user-centric</strong>{" "}
                digital experiences. I work across the whole stack: React and Next.js on the front end; Node.js, Express
                and Google Cloud Functions on the back end; and Prisma, MySQL, PostgreSQL and Firebase underneath.
              </p>
              <p>
                My work spans API architecture, analytical dashboards, interface development and database optimisation.
                I take a practical approach to hard problems, with an emphasis on clean architecture, performance and
                maintainability, and on shipping software that creates real product value.
              </p>
              <p>
                I hold a <strong>B.Sc. in Software Engineering</strong> from Shahjalal University of Science &amp; Technology (SUST), and grew from intern to
                technical lead on client projects at Technext, and now build production retail software for a
                US-based team.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Spotlight as="ul" className="facts">
                <li><span>Based in</span>{profile.location}</li>
                <li><span>Currently</span>Resonian INC · Remote</li>
                <li><span>Focus</span>Full-stack TypeScript</li>
                <li><span>Education</span>B.Sc. in Software Engineering, SUST</li>
              </Spotlight>
            </Reveal>
          </div>
        </section>

        {/* ============ EXPERIENCE ============ */}
        <section id="experience" className="wrap section">
          <SectionHead eyebrow="Experience">
            Where I&apos;ve <em>worked</em>.
          </SectionHead>
          <TimelineTrack>
            {experience.map((job, i) => (
              <Reveal as="li" key={job.title + job.dates} className={i === 0 ? "current" : ""}>
                <span className="node" aria-hidden="true" />
                <div className="job">
                  <div className="job-meta">
                    <span className="date">{job.dates}</span>
                    <span className="loc">{job.location}</span>
                  </div>
                  <div className="job-body">
                    <h3>
                      {job.title} <span className="at">· {job.company}</span>
                    </h3>
                    <ul>
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </TimelineTrack>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" className="wrap section">
          <SectionHead eyebrow="Selected work">
            Things I&apos;ve <em>built</em>.
          </SectionHead>

          <div className="features">
            {featured.map((f, i) => (
              <Reveal key={f.title}>
                <Spotlight as="article" className={`feature${i % 2 ? " reverse" : ""}`}>
                  <div className="feature-body">
                    <p className="kicker">{f.kicker}</p>
                    <h3>{f.title}</h3>
                    <p className="feature-summary">{f.summary}</p>
                    <ul className="bullets">
                      {f.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <Tags items={f.tags} />
                    <ProjectLinks live={f.live} repo={f.repo} />
                  </div>
                  <Parallax className="feature-art" offset={24}>
                    {f.art === "pos" ? <PosArt /> : f.art === "erp" ? <ErpArt /> : <DashArt />}
                  </Parallax>
                </Spotlight>
              </Reveal>
            ))}
          </div>

          <Reveal as="h3" className="sub-title">More projects</Reveal>
          <Stagger className="grid">
            {projects.map((p) => (
              <StaggerItem key={p.title}>
                <Spotlight as="article" className="card">
                  <div className="card-top">
                    <h4>
                      <a className="card-link" href={p.live ?? p.repo} target="_blank" rel="noopener">
                        {p.title}
                      </a>
                    </h4>
                    {p.live ? <span className="live-badge"><span className="live-dot" /> Live</span> : <Arrow />}
                  </div>
                  <p>{p.desc}</p>
                  <Tags items={p.tags} />
                  <div className="card-actions">
                    {p.live && <a href={p.live} target="_blank" rel="noopener">Live site <Arrow /></a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener"><GitHubIcon /> Code</a>}
                  </div>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="center">
            <a className="btn btn-outline" href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener">
              <GitHubIcon /> All repositories on GitHub
            </a>
          </Reveal>
        </section>

        {/* ============ SKILLS ============ */}
        <section id="skills" className="wrap section">
          <SectionHead eyebrow="Toolkit">
            Skills &amp; <em>tools</em>.
          </SectionHead>
          <Stagger className="skills">
            {skills.map((g) => (
              <StaggerItem key={g.group}>
                <Spotlight className="skill-group">
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* ============ RECOGNITION ============ */}
        <section className="wrap section">
          <SectionHead eyebrow="Recognition">
            Awards &amp; <em>education</em>.
          </SectionHead>
          <Stagger className="awards">
            {awards.map((a) => (
              <StaggerItem key={a.title}>
                <Spotlight className="award">
                  <span className="award-icon">{a.icon}</span>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </Spotlight>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="wrap section contact">
          <Reveal>
            <p className="eyebrow center-eyebrow">
              <span className="eyebrow-line" />
              Contact
              <span className="eyebrow-line" />
            </p>
            <h2 className="contact-title">
              Let&apos;s build something <em>together</em>.
            </h2>
            <p className="contact-copy">
              I&apos;m open to new roles, freelance work and interesting collaborations. Whether you have a question or
              a project in mind, my inbox is always open.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="contact-actions">
            <Magnetic strength={0.25}>
              <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                Say hello <Arrow />
              </a>
            </Magnetic>
            <CopyEmail email={profile.email} />
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Rafat Ahmed. Built with Next.js &amp; Motion.</p>
          <div className="footer-links">
            <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
