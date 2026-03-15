"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function AdminGuard({ children }) {

  const router = useRouter()

  useEffect(() => {

    const token = localStorage.getItem("token")

    if (!token) {
      router.push("/admin/login")
    }

  }, [])

  return children
}