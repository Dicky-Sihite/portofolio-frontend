"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import AdminGuard from "@/app/components/AdminGuard"


export default function CreateProject() {

  const router = useRouter()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [technologies, setTechnologies] = useState([])
  const [techInput, setTechInput] = useState("")
  const [githubLink, setGithubLink] = useState("")
  const [demoLink, setDemoLink] = useState("")
  const [image, setImage] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title || !description) {
      alert("Title and description are required.")
      return
    }

    const token = localStorage.getItem("token")
    const formData = new FormData()

    formData.append("title", title)
    formData.append("description", description)
    formData.append("githubLink", githubLink)
    formData.append("demoLink", demoLink)
    if (image) {
      formData.append("image", image)
    }
    formData.append("technologies", JSON.stringify(technologies))

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      )

      if (res.ok) {
        router.push("/admin/dashboard")
      } else {
        const err = await res.json()
        alert(`Failed to create project: ${err.message || 'Unknown error'}`)
      }
    } catch (error) {
      console.error(error)
      alert("Failed to create project due to network error")
    }
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-xl">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Create Project
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* TITLE */}
            <input
              className="border border-gray-300 focus:ring-2 focus:ring-black p-3 rounded w-full"
              placeholder="Project Title"
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* DESCRIPTION */}
            <textarea
              className="border border-gray-300 focus:ring-2 focus:ring-black p-3 rounded w-full"
              placeholder="Project Description"
              rows="4"
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* GITHUB */}
            <input
              className="border border-gray-300 focus:ring-2 focus:ring-black p-3 rounded w-full"
              placeholder="Github Repository"
              onChange={(e) => setGithubLink(e.target.value)}
            />

            {/* DEMO */}
            <input
              className="border border-gray-300 focus:ring-2 focus:ring-black p-3 rounded w-full"
              placeholder="Live Demo Link"
              onChange={(e) => setDemoLink(e.target.value)}
            />

            {/* TECHNOLOGIES */}
            <div>
              <input
                className="border border-gray-300 focus:ring-2 focus:ring-black p-3 rounded w-full"
                placeholder="Add Technology (press Enter)"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    if (techInput.trim() !== "") {
                      setTechnologies([...technologies, techInput])
                      setTechInput("")
                    }
                  }
                }}
              />

              {/* LIST TECH */}
              <div className="flex flex-wrap gap-2 mt-3">
                {technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-black text-white px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

            {/* IMAGE UPLOAD */}
            <div>

              <label className="block mb-2 font-medium">
                Project Image
              </label>

              <input
                type="file"
                className="w-full border p-2 rounded"
                onChange={(e) => setImage(e.target.files[0])}
              />

              {/* PREVIEW IMAGE */}
              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  className="mt-4 rounded shadow w-full"
                />
              )}

            </div>

            {/* BUTTON */}
            <button
              className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded font-semibold transition"
            >
              Create Project
            </button>

          </form>

        </div>

      </div>
    </AdminGuard>
  )
}