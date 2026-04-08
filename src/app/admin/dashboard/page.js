"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import AdminGuard from "@/app/components/AdminGuard"
import Link from "next/link"

export default function Dashboard() {
  const router = useRouter()
  const [projects, setProjects] = useState([])

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects`)
      .then(res => res.json())
      .then(data => setProjects(data.data))
  }, [])

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token")
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
    setProjects(projects.filter(p => p._id !== id))
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    router.push("/admin/login")
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">

        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-8 h-14 flex items-center justify-between">
          <h1 className="text-base font-medium text-gray-900">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="text-sm px-4 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
          >
            Logout
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-8 py-8 flex flex-col gap-6">

          {/* Actions */}
          <div className="flex justify-end">
            <Link
              href="/admin/create-project"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:opacity-80 transition-opacity"
            >
              + Create Project
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-gray-100 rounded-xl px-6 py-5">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1.5">Total Projects</p>
              <h2 className="text-3xl font-medium text-gray-900">{projects.length}</h2>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl px-6 py-5">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1.5">Portfolio Status</p>
              <span className="inline-block text-xs font-medium px-2.5 py-1 bg-green-50 text-green-700 rounded-full mt-1">
                Active
              </span>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl px-6 py-5">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1.5">Admin</p>
              <h2 className="text-lg font-medium text-gray-900 mt-1">Dicky Sihite</h2>
            </div>
          </div>

          {/* Project List */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-900">Project List</span>
              <span className="text-xs text-gray-400">{projects.length} projects</span>
            </div>

            {projects.map(project => (
              <div
                key={project._id}
                className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
              >
                <h2 className="text-sm font-medium text-gray-900">{project.title}</h2>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/edit-project/${project._id}`}
                    className="text-xs px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="text-xs px-3 py-1.5 border border-red-200 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </AdminGuard>
  )
}