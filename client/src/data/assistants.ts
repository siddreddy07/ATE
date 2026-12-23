// The helpers ATE is built from (project.md): tagging and the "why" line use AI; the picks and the week plan are plain code.
// Each one is a different kind of avatar, so each reacts to you in its own way.
import { BlocksAvatar } from "@winkfold/avatars/blocks"
import { BauhausAvatar } from "@winkfold/avatars/bauhaus"
import { ProfilesAvatar } from "@winkfold/avatars/profiles"
import { StampsAvatar } from "@winkfold/avatars/stamps"

import { sampleRecommendation } from "@/data/fixtures"
import { whyTemplate } from "@/lib/whyTemplate"

const best = sampleRecommendation.picks[0]

export const assistants = [
  {
    name: "Snap",
    Face: BlocksAvatar,
    face: "blocks/bright-eyed",
    role: "The tagger",
    does: "Looks at a photo of your piece and fills in category, colour, fit, formality and occasions. You can change any of them.",
    says: "Show me a shirt. You check my tags.",
    live: false,
  },
  {
    name: "Match",
    Face: StampsAvatar,
    face: "stamps/wink",
    role: "The recommender",
    does: "Finds the new pieces to buy that unlock the most outfits with what you own. It counts them one by one and never guesses.",
    says: best ? `For the sample wardrobe: ${best.item.name.toLowerCase()}, +${best.adds}.` : "Give me a top and a bottom.",
    live: true,
  },
  {
    name: "Muse",
    Face: ProfilesAvatar,
    face: "profiles/chestnut-fringe",
    role: "The AI stylist",
    does: "Gives each outfit one short line on why it works. It reads tags only, and never decides whether two colours match.",
    says: best ? whyTemplate(best.outfits[0]) : "Every outfit gets a reason.",
    live: false,
  },
  {
    name: "Plan",
    Face: BauhausAvatar,
    face: "bauhaus/cuppa",
    role: "The week planner",
    does: "Spreads outfits from your own clothes over the next seven days, so the same one does not come round too soon.",
    says: "Monday is sorted. So is Sunday.",
    live: true,
  },
]
