import { BrowserRouter, Route, Routes } from "react-router"

import { AppShell } from "@/components/layout/AppShell"
import AllStaplesPage from "@/pages/AllStaplesPage"
import CreditsPage from "@/pages/CreditsPage"
import HomePage from "@/pages/HomePage"
import ResultPage from "@/pages/ResultPage"
import StylistPage from "@/pages/StylistPage"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="result" element={<ResultPage />} />
          <Route path="staples" element={<AllStaplesPage />} />
          <Route path="stylist" element={<StylistPage />} />
          <Route path="credits" element={<CreditsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
