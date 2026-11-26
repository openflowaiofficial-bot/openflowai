/**
 * Client reviews shown on the home page.
 *
 * `video` reviews play a clip from public/videos/testimonials/<slug>.mp4 (+ <slug>.jpg cover).
 * Every `quote` is the client's own words, word for word: video quotes come from the video's
 * transcript, written quotes from what the client sent us. Never paraphrase one.
 */

export type Review = {
  slug: string
  name: string
  role: string
  company: string
  quote: string
  video?: { src: string; poster: string; length: string }
}

const v = (slug: string, length: string) => ({
  src: `/videos/testimonials/${slug}.mp4`,
  poster: `/videos/testimonials/${slug}.jpg`,
  length,
})

/** Reviews recorded on camera. */
export const VIDEO_REVIEWS: Review[] = []

/** Reviews clients wrote to us. */
export const WRITTEN_REVIEWS: Review[] = [
  {
    slug: "odaniel",
    name: "Service Department",
    role: "",
    company: "O'Daniel Automotive Group",
    quote:
      "My service writers aren't tied up on the phone all day — they're focused on the customers in front of them, which is where they should be.",
  },
  {
    slug: "regenerative",
    name: "Albert Bayer",
    role: "Owner",
    company: "Regenerative Mind and Body",
    quote:
      "I'm not missing calls anymore when I'm with clients, and people don't seem to mind at all — a few have even told me how easy it was to get scheduled.",
  },
]

void v
