import { lazy, Suspense } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router"

import { AppShell } from "@/components/layout/AppShell"
import AllStaplesPage from "@/pages/AllStaplesPage"
import { AteLoader } from "@/components/states/AteLoader"
import CreditsPage from "@/pages/CreditsPage"
import HomePage from "@/pages/HomePage"
import ProfilePage from "@/pages/ProfilePage"
import ResultPage from "@/pages/ResultPage"

// Loaded on demand: it is the one page with all the toys.
const AssistantsPage = lazy(() => import("@/pages/AssistantsPage"))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="result" element={<ResultPage />} />
          <Route path="staples" element={<AllStaplesPage />} />
          <Route
            path="assistants"
            element={
              <Suspense fallback={<AteLoader label="Getting your crew together" className="min-h-svh" />}>
                <AssistantsPage />
              </Suspense>
            }
          />
          <Route path="stylist" element={<Navigate to="/assistants" replace />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="credits" element={<CreditsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
