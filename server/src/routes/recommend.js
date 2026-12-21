import { Router } from "express"

const router = Router()

// POST /api/recommend { session_id } -> top 3 picks with outfits
router.post("/", (_req, res) => res.status(501).json({ error: "Not built yet" }))

export default router
