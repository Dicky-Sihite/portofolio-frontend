export default function TechStack() {
  const stack = [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg" },
    { name: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Laravel",    icon: "https://laravel.com/img/logomark.min.svg" },
    { name: "CodeIgniter",icon: "https://codeigniter.com/assets/icons/ci-logo.png" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" },
    { name: "MySQL",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-plain.svg" },
    { name: "Tailwind",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Figma",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-plain.svg" },
    { name: "Git",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg" }
  ];

  /* Duplicate array for seamless infinite scrolling */
  const duplicatedStack = [...stack, ...stack];

  return (
    <section className="tech-section">
      <div className="container">
        <p className="section-label reveal">Tools & Technologies</p>
        <h2 className="section-heading reveal">My <em>Tech</em> Stack</h2>
      </div>

      <div className="tech-marquee-wrapper reveal reveal-delay-1">
        <div className="tech-marquee-track">
          {duplicatedStack.map((tech, i) => (
            <div key={`${tech.name}-${i}`} className="tech-item">
              <img src={tech.icon} alt={tech.name} className="tech-icon" loading="lazy" />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}