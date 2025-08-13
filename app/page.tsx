'use client'
import type React from "react"
import { useAuth, AuthProvider } from "@/hooks/use-auth"
import Dashboard from "@/components/Dashboard"
import AuthForm from "@/components/AuthForm"

export default function Component() {
  return (
    <AuthProvider>
      <SinglePage />
    </AuthProvider>
  )
}

function SinglePage() {
  const { user } = useAuth()
  console.log("User in page.tsx:", user)
  return user ? <Dashboard /> : <AuthForm />
}
