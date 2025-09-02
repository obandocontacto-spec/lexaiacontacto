import Hero from '@/components/Hero'
import { HowItWorks, Benefits } from '@/components/FeatureGrid'
import UseCaseCards from '@/components/UseCaseCards'
import { SectorsHome } from '@/components/SectorCard'
import LogoCloud from '@/components/LogoCloud'
import Testimonial from '@/components/Testimonial'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import LeadForm from '@/components/LeadForm'

export default function Page() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <HowItWorks />
      <Benefits />
      <UseCaseCards />
      <SectorsHome />
      <section id="lead-form" className="section">
        <div className="container-base grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="font-manrope text-3xl md:text-4xl font-bold">Conversemos</h2>
            <p className="mt-2 text-muted-foreground max-w-prose">Cuéntanos tu contexto y te mostraremos cómo automatizar atención, integraciones y flujos con IA.</p>
          </div>
          <LeadForm />
        </div>
      </section>
      <Testimonial />
      <FAQ />
      <CTASection />
    </>
  )
}
