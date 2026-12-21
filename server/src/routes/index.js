import { Router } from "express"
import combosRoutes from "./combos.js"
import itemsRoutes from "./items.js"
import recommendRoutes from "./recommend.js"

const router = Router()

router.get("/health", (_req, res) => res.json({ ok: true }))
router.use("/items", itemsRoutes)
router.use("/recommend", recommendRoutes)
router.use("/combos", combosRoutes)

export default router
