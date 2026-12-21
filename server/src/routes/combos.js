import { Router } from "express"

const router = Router()

// POST /api/combos/reject (will be protected by STYLIST_KEY)
router.post("/reject", (_req, res) => res.status(501).json({ error: "Not built yet" }))

export default router
