import type { Metadata } from "next"
import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { Security } from "@/components/security"

export const metadata: Metadata = {
  title: "Security and Privacy",
  description: "How OpenFlow AI protects your calls, messages and customer data.",
  alternates: { canonical: "/security" },
}

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <Security />
      </main>
      <Footer />
    </div>
  )
}
