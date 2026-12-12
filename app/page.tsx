import { ArrowUpRight, Instagram, Youtube, Mail, Play } from "lucide-react";

const videos = [
  { number: "01", title: "Little escapes & new places", category: "Travel" },
  { number: "02", title: "Everyday moments", category: "Lifestyle" },
  { number: "03", title: "Life beyond the classroom", category: "Work & Life" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#home">SP<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a><a href="#vlogs">Vlogs</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#vlogs" aria-label="Explore vlogs">
          <ArrowUpRight size={18} />
        </a>
      </nav>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Assistant Professor · Creator</p>
          <h1>Curious mind.<br /><em>Creative life.</em></h1>
          <p className="hero-text">
            Hello, I’m <strong>Sankuli Parate (Hatgaonkar)</strong>. I teach,
            explore new places, and document the small moments that make life meaningful.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#vlogs">
              Watch vlogs <Play size={15} fill="currentColor" />
            </a>
            <a className="text-link" href="#about">
              About me <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="portrait" aria-label="Portrait placeholder">
          <span>SP</span>
          <p>Based in India</p>
        </div>
      </section>

      <section className="about section wrap" id="about">
        <p className="section-kicker">01 — About</p>
        <div className="about-grid">
          <h2>One life,<br /><em>many stories.</em></h2>
          <div className="about-copy">
            <p>I’m an Assistant Professor with 3.5 years of experience and a passion for making knowledge approachable. Outside my professional world, I enjoy discovering new experiences and documenting them through videos.</p>
            <p>This space brings together my work, interests and vlogs — a personal corner to connect, share and keep creating.</p>
          </div>
        </div>
      </section>

      <section className="vlogs section" id="vlogs">
        <div className="wrap">
          <div className="section-top">
            <div>
              <p className="section-kicker">02 — Vlogs</p>
              <h2>Recent<br /><em>stories.</em></h2>
            </div>
            <p className="section-intro">Travel, daily life and moments beyond the classroom.</p>
          </div>
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.number}>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label={`Watch ${video.title}`}>
                  <div className="video-visual">
                    <span className="video-number">{video.number}</span>
                    <span className="play-circle"><Play size={18} fill="currentColor" /></span>
                  </div>
                  <div className="video-info">
                    <p className="eyebrow">{video.category}</p>
                    <h3>{video.title}</h3>
                    <span className="video-link">Watch video <ArrowUpRight size={14} /></span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-section wrap">
        <p>Collect moments.<br /><em>Tell stories.</em></p>
      </section>

      <footer id="contact">
        <div className="footer-main wrap">
          <div>
            <p className="section-kicker">03 — Let’s connect</p>
            <h2>Say <em>hello.</em></h2>
          </div>
          <div className="contact-card">
            <a className="email" href="mailto:sankuliparate99@gmail.com">
              sankuliparate99@gmail.com <ArrowUpRight size={18} />
            </a>
            <div className="socials">
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={19} /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>
              <a href="mailto:sankuliparate99@gmail.com" aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom wrap"><a className="brand" href="#home">SP<span>.</span></a><span>© 2026 Sankuli Parate (Hatgaonkar)</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
