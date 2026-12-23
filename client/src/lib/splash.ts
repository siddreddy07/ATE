// The intro plays once, then stays away for two days. The stamp lives in localStorage; private mode or blocked storage just means it plays each visit.
const KEY = "ate:intro-seen"
const TWO_DAYS = 2 * 24 * 60 * 60 * 1000

function due(): boolean {
  try {
    const seen = Number(localStorage.getItem(KEY))
    return !seen || Date.now() - seen > TWO_DAYS
  } catch {
    return true
  }
}

// Decided once per page load so every component agrees (the navbar waits for the intro only if there is one).
export const SPLASH_ON = typeof window !== "undefined" && due()

// Intro length in seconds, up to the moment the curtain starts lifting.
export const SPLASH_HOLD = 4.2
export const SPLASH_EXIT = 0.9

export function stampSplash() {
  try {
    localStorage.setItem(KEY, String(Date.now()))
  } catch {
    /* storage unavailable: nothing to remember */
  }
}

// Seconds left until the curtain is halfway off; 0 once it has gone. For things that should enter as it lifts.
export const curtainDelay = () => (SPLASH_ON ? Math.max(0, SPLASH_HOLD + SPLASH_EXIT * 0.5 - performance.now() / 1000) : 0)
