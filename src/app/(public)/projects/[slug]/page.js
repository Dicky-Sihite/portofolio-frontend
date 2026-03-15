import { getProjectBySlug } from "@/lib/api"
import Image from "next/image"  

export default async function ProjectDetail({ params }) {

  const project = await getProjectBySlug(params.slug)

  return (

    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        {project.title}
      </h1>

      {project.imageUrl && (
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={500}
          height={300}
          className="rounded mb-3"
        />
      )}

      <p className="text-lg text-gray-700 mb-6">
        {project.description}
      </p>

      <div className="flex gap-4">

        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            className="bg-black text-white px-4 py-2 rounded"
          >
            GitHub
          </a>
        )}

        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Live Demo
          </a>
        )}

      </div>

    </div>

  )

}