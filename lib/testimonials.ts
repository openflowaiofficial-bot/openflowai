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
export const VIDEO_REVIEWS: Review[] = [
  {
    slug: "vetcomm",
    name: "Kate Monroe",
    role: "Founder & CEO",
    company: "VetComm",
    quote:
      "It's helped with our efficiencies, our touch points with our veterans, and helping our people do more purposeful work.",
    video: v("vetcomm", "1:05"),
  },
  {
    slug: "horizon-trust",
    name: "Julie Hardwick",
    role: "Chief Operating Officer",
    company: "Horizon Trust",
    quote:
      "You guys have been really easy to work with, wonderful. You're fluid with us, so it's been a great experience overall, and we're excited to implement more AI.",
    video: v("horizon-trust", "0:39"),
  },
  {
    slug: "claudia",
    name: "Claudia",
    role: "",
    company: "Real estate",
    quote:
      "The biggest things that I've noticed is how fast the AI can learn. You're feeding it information, in the next call it's already grasping it.",
    video: v("claudia", "1:00"),
  },
  {
    slug: "greg",
    name: "Greg",
    role: "",
    company: "On his first call with the agent",
    quote: "I didn't want to look at it. And then I did, and there was nothing else that I've seen like it.",
    video: v("greg", "0:24"),
  },
]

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
