import Link from "next/link"


export default function ProjectCard({ project, number }) {
  const ensureProtocol = (url) => {
    if (!url) return '';
    return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
  };

  if (!project) return null

  return (
    <div className="project-card reveal">
      <div className="project-img">
        <Link href={`/projects/${project.slug}`} className="block">

          {project.imageUrl && (
            <img
              src={project.imageUrl}
              alt={project.title}
              width={400}
              height={250}
              className="w-full h-auto object-cover"
            />
          )}
        </Link>
        <div className="overlay">
          {project.demoLink && (
            <a href={ensureProtocol(project.demoLink)} target="_blank" rel="noopener noreferrer">↗ View site</a>
          )}
          {project.githubLink && (
            <a href={ensureProtocol(project.githubLink)} target="_blank" rel="noopener noreferrer">⌥ GitHub</a>
          )}
        </div>
      </div>
      <div className="project-info">
        <p className="project-num">
          {String(number).padStart(2, "0")}
        </p>
        <h3 className="text-xl font-semibold p-4">
          {project.title}
        </h3>
        <div className="tags">
          {project.technologies?.map((tech, index) => (
            <span
              key={index}
              className="bg-gray-200 px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>

    </div>


  )
}