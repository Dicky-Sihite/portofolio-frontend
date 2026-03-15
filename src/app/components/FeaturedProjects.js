import { getProjects } from "@/lib/api"
import ProjectCard from "./ProjectCard"

export default async function FeaturedProjects(){

  const data = await getProjects()

  const projects = data.data.slice(0,3)

  return(

    <section className="py-16">

      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {projects.map(project=>(
          <ProjectCard
            key={project._id}
            project={project}
          />
        ))}

      </div>

    </section>

  )

}