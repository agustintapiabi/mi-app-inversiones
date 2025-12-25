import { HeroSection } from "@/components/landing/HeroSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { SecuritySection } from "@/components/landing/SecuritySection"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-6 mx-auto">
          <div className="font-bold text-xl">FinanceTracker</div>
          <nav className="flex items-center gap-4">
            <Link href="/api/auth/signin">
              <Button variant="ghost" size="sm">Log In</Button>
            </Link>
            <Link href="/api/auth/signin">
              <Button size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <HeroSection />
      <FeaturesSection />
      <SecuritySection />

      <footer className="w-full border-t py-6 text-center text-sm text-muted-foreground">
        © 2025 Finance Tracker. All rights reserved.
      </footer>
    </main>
  )
}
