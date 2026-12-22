import mongoose from "mongoose"

// Schema: one person using the app. Everything except timestamps is optional (only if they provide it).
// Items belong to a user, so they outlive any single session.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    gender: { type: String, enum: ["M", "F"] },
    // Basics that help personalise outfit picks, same values as the Item model.
    preferredFit: { type: String, enum: ["slim", "regular", "relaxed", "oversized"] },
    usualOccasions: { type: [String], default: [] }, // e.g. work, casual, party
    favouriteColours: { type: [String], default: [] },
    avoidColours: { type: [String], default: [] },
  },
  { timestamps: true }
)

// Model: User.create(), User.findById() talk to the "users" collection.
export default mongoose.model("User", userSchema)
