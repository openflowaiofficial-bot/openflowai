"use client"

import { Phone } from "lucide-react"

/** Starts a live browser call with the demo agent (the same call the corner phone button starts). */
export function TalkButton({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("openflow:start-call"))}
      className={className}
    >
      <Phone className="h-4 w-4" aria-hidden />
      {children}
    </button>
  )
}
