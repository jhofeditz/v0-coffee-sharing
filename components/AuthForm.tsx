import type React from "react"
import { useActionState, useEffect } from "react"
import { Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { login } from "@/lib/action"

export default function AuthForm({ setUser }: { setUser: Function }) {
  const [state, formAction, pending] = useActionState(login, { email: '', errorMsg: '' })
    // update local login value
    useEffect(() => {
        if (state.email) {
            setUser(state.email)
        }
    }, [state, setUser])


  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/70 backdrop-blur-sm border-amber-200">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Coffee className="h-8 w-8 text-amber-700" />
            <span className="text-2xl font-bold text-amber-900">Coffee Tracker</span>
          </div>
          {state.errorMsg && <p className="error">{state.errorMsg}</p>}
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-amber-800">
                Email
              </Label>
              <Input
                name="email"
                type="email"
                required
                className="border-amber-200 focus:border-amber-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-amber-800">
                Password
              </Label>
              <Input
                name="password"
                type="password"
                required
                className="border-amber-200 focus:border-amber-500"
              />
            </div>
            <Button type="submit" className="w-full bg-amber-700 hover:bg-amber-800 text-white" disabled={pending}>
              {pending ? "Loading..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
