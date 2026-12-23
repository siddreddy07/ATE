import { BlocksAvatar } from "@winkfold/avatars/blocks"

import { currentUser } from "@/data/user"

// The user's own face: same name, same face. Its eyes follow the cursor.
export function UserAvatar({ size = 40, name = currentUser.name, className }: { size?: number; name?: string; className?: string }) {
  return <BlocksAvatar name={name} size={size} shape="squircle" colors="vivid" motion="auto" interactive title={name} className={className} />
}
