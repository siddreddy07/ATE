import mongoose from "mongoose"

// Schema: the shape of one clothing item (fields and their rules).
const itemSchema = new mongoose.Schema(
  {
    source: { type: String, enum: ["catalog", "sample", "user"], required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true }, // owner, only for user items
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: ["top", "bottom", "shoes", "layer"], required: true },
    colour: { type: String, required: true, lowercase: true, trim: true },
    fit: { type: String, enum: ["slim", "regular", "relaxed", "oversized"], required: true },
    formality: { type: Number, min: 1, max: 5, required: true },
    occasions: { type: [String], default: [] },
    image_url: { type: String, required: true },
  },
  { timestamps: true }
)

// Model: the tool built from the schema. Item.find(), Item.create(), Item.deleteOne() talk to the "items" collection.
export default mongoose.model("Item", itemSchema)
