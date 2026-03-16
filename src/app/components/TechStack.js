export default function TechStack() {

  const stack1 = [
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg" },
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Laravel", icon: "https://laravel.com/img/logomark.min.svg" },
    { name: "CodeIgniter", icon: "https://codeigniter.com/assets/icons/ci-logo.png" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" },
    { name: "MySQL", icon: "https://www.vectorlogo.zone/logos/mysql/mysql-official.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-plain.svg" },
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg" }
  ];

  const stack2 = [
    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Hapi.js", icon: "https://www.vectorlogo.zone/logos/hapijs/hapijs-ar21.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
    { name: "Vercel", icon: "https://assets.vercel.com/image/upload/front/favicon/vercel/180x180.png" },
    { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" }
  ];

  const duplicatedStack1 = [...stack1, ...stack1];
  const duplicatedStack2 = [...stack2, ...stack2];

  return (
    <section className="tech-section">

      <div className="container">
        <p className="section-label reveal">Tools & Technologies</p>
        <h2 className="section-heading reveal">My <em>Tech</em> Stack</h2>
      </div>

      {/* ROW 1 */}
      <div className="tech-marquee-wrapper reveal">
        <div className="tech-marquee-track">
          {duplicatedStack1.map((tech, i) => (
            <div key={`${tech.name}-${i}`} className="tech-item">
              <img src={tech.icon} alt={tech.name} className="tech-icon" loading="lazy"/>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ROW 2 */}
      <div className="tech-marquee-wrapper reverse reveal">
        <div className="tech-marquee-track">
          {duplicatedStack2.map((tech, i) => (
            <div key={`${tech.name}-${i}`} className="tech-item">
              <img src={tech.icon} alt={tech.name} className="tech-icon" loading="lazy"/>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}