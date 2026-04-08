const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getProjects() {

  const res = await fetch(`${API_URL}/api/projects`, {
    cache: "no-store"
  })

  return res.json()

}

export async function getProjectBySlug(slug) {

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${slug}`,
    { cache: "no-store" }
  )

  return res.json()

}

export async function deleteProject(id, token) {

  await fetch(`${API_URL}/api/projects/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
}