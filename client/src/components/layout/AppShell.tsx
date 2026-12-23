import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"

import { AddClothesDrawer } from "@/components/AddClothesDrawer"
import { Splash } from "@/components/Splash"
import { Footer } from "@/components/layout/Footer"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Toaster } from "@/components/ui/sonner"

export function AppShell() {
  const { pathname } = useLocation()

  // Every new page starts at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <Splash />
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Outlet />
      </main>
      <Footer />
      <AddClothesDrawer />
      <Toaster position="top-center" />
    </div>
  )
}
