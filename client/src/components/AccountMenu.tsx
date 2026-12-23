import { LogOut, Shirt, UserRound } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { UserAvatar } from "@/components/UserAvatar"
import { cn } from "@/lib/utils"
import { useUser } from "@/store/useUser"
import { useWardrobe } from "@/store/useWardrobe"

const ROW = "flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2 text-[14px] font-bold transition-colors duration-150 hover:bg-black/5"

// The account menu, opened from your name and face in the navbar.
export function AccountMenu() {
  const [open, setOpen] = useState(false)
  const { user, logIn, logOut } = useUser()
  const setAddOpen = useWardrobe((w) => w.setAddOpen)
  const close = () => setOpen(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="pointer-events-auto flex min-h-11 items-center gap-2" aria-label="Account">
        <span className="text-[14px] leading-none font-bold">{user ? user.name : "Log in"}</span>
        {user ? <UserAvatar size={28} /> : <UserRound className="size-7 rounded-lg bg-white/10 p-1" aria-hidden />}
      </PopoverTrigger>
      {/* Small, and it grows out of the avatar: the little point sits right under it. */}
      <PopoverContent align="end" sideOffset={8} className="w-48 gap-0 rounded-2xl bg-white p-1.5 text-black shadow-[0_14px_32px_rgb(0_0_0/0.55)]">
        <span aria-hidden className="absolute -top-1 right-2.5 size-3 rotate-45 rounded-[2px] bg-white" />
        {user ? (
          <nav aria-label="Account">
            <p className="border-b border-black/10 px-2 pt-1 pb-2 text-[13px] font-semibold text-neutral-600">Hi, {user.name}</p>
            <Link to="/profile" onClick={close} className={cn(ROW, "mt-1")}>
              <UserRound className="size-4 text-brand" aria-hidden /> Profile
            </Link>
            <button type="button" className={ROW} onClick={() => (close(), setAddOpen(true))}>
              <Shirt className="size-4 text-brand" aria-hidden /> My clothes
            </button>
            <button type="button" className={ROW} onClick={logOut}>
              <LogOut className="size-4 text-brand" aria-hidden /> Log out
            </button>
          </nav>
        ) : (
          <div className="space-y-1 p-1 text-center">
            <Button variant="brand" className="h-10 w-full" onClick={logIn}>
              Sign up
            </Button>
            <button type="button" className="min-h-10 w-full text-[14px] font-bold" onClick={logIn}>
              Log in
            </button>
            <p className="text-[11px] text-neutral-600">Demo only for now.</p>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
