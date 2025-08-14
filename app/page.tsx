'use client'
import type React from "react"
import { useState } from "react"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Dashboard from "@/components/Dashboard"
import AuthForm from "@/components/AuthForm"

const queryClient = new QueryClient()
export default function Component() {
  return (
    <QueryClientProvider client={queryClient}>
      <SinglePage />
    </QueryClientProvider>
  )
}
function SinglePage() {
  // simple user authentication handler
  const [ user, setUser ] = useState<string | null>(null)
  return user ? <Dashboard user={user} logout={() => setUser(null)} /> : <AuthForm setUser={setUser} />
}
