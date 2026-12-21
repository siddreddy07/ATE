import mongoose from "mongoose"

// Local MongoDB by default. Set MONGODB_URI to use another one.
const MONGODB_URI = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/staple"

export async function connectDB() {
  await mongoose.connect(MONGODB_URI)
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`)
}
