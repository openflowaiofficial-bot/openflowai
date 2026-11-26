"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CONSENT_STORAGE_KEY, hasConsent, loadTrackers, trackPageView } from "@/lib/tracking"

export function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  // On first load: honor a saved choice, or show the banner.
  useEffect(() => {
    let choice: string | null = null
    try {
      choice = localStorage.getItem(CONSENT_STORAGE_KEY)
    } catch {
      /* storage blocked — treat as no choice */
    }
    if (choice === "accepted") {
      loadTrackers()
    } else if (choice !== "declined") {
      setVisible(true)
    }
  }, [])

  // Report client-side navigations as page views once trackers are running.
  useEffect(() => {
    if (hasConsent()) trackPageView(pathname)
  }, [pathname])

  const accept = () => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, "accepted")
    } catch {
      /* ignore */
    }
    setVisible(false)
    loadTrackers()
  }

  const decline = () => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, "declined")
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-4 left-4 right-24 z-[100] sm:right-auto sm:max-w-md">
      <div className="flex items-center gap-3 rounded-lg border border-line bg-white py-2.5 pl-4 pr-2.5 shadow-lg">
        <p className="text-[0.8125rem] leading-snug text-ink-soft">
          We use cookies for analytics and ads.{" "}
          <Link href="/cookies" className="font-medium text-brand underline underline-offset-2">
            Cookie policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={decline}
            className="rounded-md px-2.5 py-1.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:bg-mist"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="rounded-md bg-ink px-3 py-1.5 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-ink/85"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
