import Header from "@/components/header"
import { Hero } from "@/components/hero"
import { Reviews } from "@/components/reviews"
import { Features } from "@/components/features"
import { UseCaseReel } from "@/components/use-case-reel"
import { CaseStudies } from "@/components/case-studies"
import { CrmShowcase } from "@/components/crm-showcase"
import { WorksWith } from "@/components/works-with"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Reviews />
        <Features />
        <UseCaseReel />
        <CaseStudies />
        <CrmShowcase />
        <WorksWith />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
