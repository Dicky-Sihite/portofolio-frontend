"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
    const data = await res.json()
    if (data.token) {
      localStorage.setItem("token", data.token)
      router.push("/admin/dashboard")
    } else {
      alert("Login gagal. Periksa username dan password.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="bg-white border border-gray-100 rounded-xl p-10 w-full max-w-sm">

        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mb-3">
            <svg className="w-5 h-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a5 5 0 100 10A5 5 0 0010 2zm0 12c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" />
            </svg>
          </div>
          <h1 className="text-lg font-medium text-gray-900">Admin Login</h1>
          <p className="text-xs text-gray-400 mt-1">Masuk ke panel pengelola portofolio</p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-500 tracking-wide">Username</label>
            <input
              placeholder="Masukkan username"
              onChange={(e) => setUsername(e.target.value)}
              className="h-10 px-3 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-500 tracking-wide">Password</label>
            <input
              type="password"
              placeholder="Masukkan password"
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 px-3 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:border-gray-400 focus:bg-white transition-colors"
            />
          </div>

          <button
            onClick={handleLogin}
            className="h-10 mt-1 bg-gray-900 text-white text-sm font-medium rounded-lg hover:opacity-80 transition-opacity"
          >
            Login
          </button>
        </div>

        <p className="text-center text-xs text-gray-300 mt-6">Dicky Sihite · Portfolio Admin</p>
      </div>
    </div>
  )
}