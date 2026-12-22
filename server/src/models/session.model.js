import mongoose from "mongoose"

export const SESSION_DAYS = 30

// Schema: one browser visit by a user. MongoDB generates the _id; the browser keeps it as its session id.
const sessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    // MongoDB deletes the session automatically once this date passes (TTL index).
    // Push it forward on each visit to keep an active session alive.
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
      index: { expires: 0 },
    },
  },
  { timestamps: true }
)

// Model: Session.findById(), Session.create() talk to the "sessions" collection.
export default mongoose.model("Session", sessionSchema)
