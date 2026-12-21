import cors from "cors"
import express from "express"
import { connectDB } from "./config/db.js"
import routes from "./routes/index.js"

const PORT = process.env.PORT ?? 8080

const app = express()
app.use(cors({ origin: "http://localhost:5173" })) // the Vite client
app.use(express.json())
app.use("/api", routes)

async function start() {
  await connectDB()
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
}

start().catch((err) => {
  console.error("Could not start the server:", err.message)
  process.exit(1)
})
