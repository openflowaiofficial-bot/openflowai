"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { track } from "@/lib/tracking"

/** A cover image with a play button that swaps to the video when pressed. */
export function VideoPlayer({
  src,
  poster,
  title,
  length,
  trackAs,
  eager = false,
  className = "",
}: {
  src: string
  poster: string
  title: string
  length: string
  trackAs: string
  eager?: boolean
  className?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={`relative aspect-video overflow-hidden rounded-lg bg-ink ${className}`}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          controls
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            track("video_watched", { video: trackAs, title })
            setPlaying(true)
          }}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/10" />
          <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            Watch, {length}
          </span>
        </button>
      )}
    </div>
  )
}
