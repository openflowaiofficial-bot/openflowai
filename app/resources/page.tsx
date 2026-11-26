import type { Metadata } from "next"
import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { FreeResources } from "@/components/free-resources"

export const metadata: Metadata = {
  title: "Free Guides",
  description: "Free guides from OpenFlow AI on putting AI voice agents to work in your business.",
  alternates: { canonical: "/resources" },
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <FreeResources />
      </main>
      <Footer />
    </div>
  )
}
