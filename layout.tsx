import { Navigation } from "@/components/layout/navigation"
import { UserLogin } from "@/components/auth/user-login"

export const metadata = {
  title: "Sign In | Fix My Road",
  description: "Sign in to report potholes and track your complaints",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <UserLogin />
      </main>
    </div>
  )
}
