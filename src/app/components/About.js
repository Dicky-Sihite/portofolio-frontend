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
            Informatics Management student at Universitas Negeri Surabaya with a focus on Full-Stack Web Development.
            Experienced in building web applications using JavaScript, PHP, Node.js, Express.js, Next.js, and Laravel, along with database management using PostgreSQL. 
            Skilled in user interface design with Figma, from wireframing to interactive prototype design, and familiar with using GitHub in the software development workflow. 
          </p>
          <p className="reveal reveal-delay-2">
            Gained hands-on experience through a 4-month internship as a Full Stack Developer at the Dinas Perpustakaan dan Kearsipan Kota Surabaya, followed by a 4-month MSIB Independent Study program as a Backend Developer at Celerates (PT Mitra Talenta Group). 
            These experiences covered the development of a Library Catalog Website, RESTful API implementation, and backend system development.  
            Able to work both independently and in a team, with strong analytical and problem-solving skills in developing effective and well-structured software solutions.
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