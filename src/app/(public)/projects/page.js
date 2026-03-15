import { getProjects } from "@/lib/api"
import ProjectCard from "@/app/components/ProjectCard"

export default async function ProjectsPage() {

  const data = await getProjects()

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-8">
        My Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {data.data.map(project => (
          <ProjectCard
            key={project._id}
            project={project}
          />
        ))}

      </div>

    </div>
  )
}