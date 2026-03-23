import { Hero } from '@/components/Hero'
import { TrustIndicators } from '@/components/TrustIndicators'
import { LogoMarquee } from '@/components/LogoMarquee'
import { EducationalContent } from '@/components/EducationalContent'
import { Calculator } from '@/components/Calculator'

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <LogoMarquee />
      <EducationalContent />
      <Calculator />
    </>
  )
}
