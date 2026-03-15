import DecryptedText from '../components/effect/DecryptedText';

export default function Hero(){

  return(

  <section className="hero container">
    <div className="hero-inner">

      <div className="hero-text">
        <div className="hero-badge">Manajemen Informatika</div>
        <h1 className="hero-name">
          Dicky<br/>
          <span className="line-2">Sihite</span>
        </h1>
        <p className="hero-role"><DecryptedText text="Software Developer"   speed={80}
  maxIterations={20}
  sequential
  revealDirection="start"
  className="text-6xl font-bold" /></p>
        <p className="hero-desc">
          I develop software and design user interfaces and user experiences (UI/UX). With over 2 years of experience, I focus on building digital products that are responsive, accessible, and provide an optimal user experience.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Let&apos;s work together →</a>
          <a href="#projects" className="btn-secondary">View projects</a>
        </div>
        <div className="scroll-hint">
          <div className="scroll-line"></div>
          Scroll to explore
        </div>
      </div>

      <div className="hero-img-wrap">
        <div className="hero-img-card">
          <img src="https://res.cloudinary.com/dxi0iewjs/image/upload/v1773215409/hero_ripejw.png" alt="Dicky Sihite" loading="lazy"/>
          <div className="hero-stats">
            <div className="stat-pill">
              <span className="num">2+</span>
              <span className="lbl">Years exp.</span>
            </div>
            <div className="stat-pill">
              <span className="num">12+</span>
              <span className="lbl">Projects</span>
            </div>
          </div>
        </div>
        <div className="hero-tag">Software Developer</div>
      </div>

    </div>
    
  </section>

  )

}