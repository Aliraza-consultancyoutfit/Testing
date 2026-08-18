import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { SkillsSection } from '@/components/skills-section'
import { WorkSection } from '@/components/work-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main>
        <HeroSection />
        <SkillsSection />
        <WorkSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
