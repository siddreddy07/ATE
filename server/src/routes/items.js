import { Router } from "express"

const router = Router()

// Not built yet. Each route answers 501 until its phase is done.
const notBuilt = (_req, res) => res.status(501).json({ error: "Not built yet" })

router.post("/", notBuilt) // photo upload, returns tags
router.patch("/:id", notBuilt) // edit tags
router.delete("/:id", notBuilt) // remove an item

export default router
