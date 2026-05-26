import { Navigation } from "@/components/layout/navigation"
import { UserLogin } from "@/components/auth/user-login"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <UserLogin />
      </main>
      <footer className="border-t border-border/50 px-4 py-8 text-center text-sm text-muted-foreground">
        <p>Fix My Road - Smart Pothole Reporting Platform</p>
        <p className="mt-1">Making roads safer, one report at a time.</p>
      </footer>
    </div>
  )
}
