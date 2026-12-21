import mongoose from "mongoose"

const rejectedComboSchema = new mongoose.Schema(
  {
    combo_key: { type: String, required: true, unique: true }, // sorted item ids joined with "|"
  },
  { timestamps: true }
)

export default mongoose.model("RejectedCombo", rejectedComboSchema)
