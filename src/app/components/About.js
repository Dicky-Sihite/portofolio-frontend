import Lanyard from "./effect/Lanyard"

export default function About() {
  return (

<section id="about" className="about">
    <div className="container">
      <p className="section-label reveal">Who I am</p>
      <h2 className="section-heading reveal">Get to <em>know</em> me</h2>
        <div className="about-grid">
      <Lanyard position={[0,0,20]} gravity={[0,-40,0]} />
        <div className="about-content">
          <h3 className="reveal">Building the digital future.</h3>
          <p className="reveal reveal-delay-1">
            An active Informatics Management student at Universitas Negeri Surabaya with expertise in web development, 
            database management, and UI/UX design. Experienced in developing web-based software using Laravel, CodeIgniter, and 
            JavaScript frameworks, as well as designing user interfaces using Figma and Canva. 
          </p>
          <p className="reveal reveal-delay-2">
            Experienced in the development of the Library Catalog Website for the Dinas Perpustakaan dan Kearsipan Kota Surabaya, 
            including managing ±106,000 book records and redesigning the website interface to improve its modern appearance and usability. 
            Able to work independently and collaboratively within a team, with strong adaptability and a fast learning mindset. Currently pursuing a career as 
            a Full Stack Developer with the long-term goal of becoming a Senior Software Engineer.
          </p>

          <div className="skills-grid reveal reveal-delay-3">

            <div className="skill-chip">
              <div className="skill-name"><img src="https://codeigniter.com/assets/icons/ci-logo.png" alt="CodeIgniter Logo" className="logo-icon" loading="lazy"
                />CodeIgniter</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.75"></div>
              </div>
            </div>

            <div className="skill-chip">
              <div className="skill-name"><img src="https://laravel.com/img/logomark.min.svg" alt="Laravel Logo" className="logo-icon" loading="lazy"
                />Laravel</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.65"></div>
              </div>
            </div>

            <div className="skill-chip">
              <div className="skill-name"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" alt="JavaScript Logo" className="logo-icon" loading="lazy"
                />JavaScript</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.70"></div>
              </div>
            </div>
            <div className="skill-chip">
              <div className="skill-name"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" alt="PostgreSQL Logo" className="logo-icon" loading="lazy"
                />PostgreSQL</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.75"></div>
              </div>
            </div>
            <div className="skill-chip">
              <div className="skill-name"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg" alt="Git Logo" className="logo-icon" loading="lazy"
                />Git / GitHub</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.65"></div>
              </div>
            </div>
            <div className="skill-chip">
              <div className="skill-name"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-plain.svg" alt="Figma Logo" className="logo-icon" loading="lazy"
                />Figma</div>
                <div className="skill-bar"><div className="skill-fill" data-width="0.90"></div>
              </div>
            </div>
          </div>

          <a href="#contact" className="btn-primary reveal">Get in touch →</a>
        </div>
      </div>
    </div>
  </section>
  )
}