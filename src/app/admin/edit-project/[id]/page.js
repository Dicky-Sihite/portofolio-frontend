"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import AdminGuard from "@/app/components/AdminGuard"

export default function EditProject() {

  const router = useRouter()
  const params = useParams()

  const id = params.id

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [githubLink, setGithubLink] = useState("")
  const [demoLink, setDemoLink] = useState("")
  const [image, setImage] = useState(null)

  useEffect(() => {

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`)
      .then(res => res.json())
      .then(data => {

        setTitle(data.title)
        setDescription(data.description)
        setGithubLink(data.githubLink)
        setDemoLink(data.demoLink)

      })

  }, [id])

  const handleSubmit = async (e) => {

    e.preventDefault()

    const token = localStorage.getItem("token")

    const formData = new FormData()

    formData.append("title", title)
    formData.append("description", description)
    formData.append("githubLink", githubLink)
    formData.append("demoLink", demoLink)

    if(image){
      formData.append("image", image)
    }

    await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      }
    )

    router.push("/admin/dashboard")

  }

  return (
    <AdminGuard>

      <div className="max-w-xl mx-auto p-8">

        <h1 className="text-2xl font-bold mb-6">
          Edit Project
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="border p-2 w-full"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />

          <input
            className="border p-2 w-full"
            value={githubLink}
            onChange={(e)=>setGithubLink(e.target.value)}
          />

          <input
            className="border p-2 w-full"
            value={demoLink}
            onChange={(e)=>setDemoLink(e.target.value)}
          />

          <input
            type="file"
            onChange={(e)=>setImage(e.target.files[0])}
          />

          <button className="bg-black text-white px-4 py-2">
            Update Project
          </button>

        </form>

      </div>

    </AdminGuard>
  )
}