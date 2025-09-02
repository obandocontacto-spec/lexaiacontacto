import Link from 'next/link'
import { site } from '@/content/config'

export default function Hero() {
  return (
    <section className="section">
      <div className="container-base grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="font-manrope text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            {site.tagline}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-prose">
            Asistentes y automatización con IA para atención en web, WhatsApp y redes. Integraciones con CRM, flujos orquestados y analítica para crecer con eficiencia.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link href="/#lead-form" className="btn-primary">Empezar gratis</Link>
            <Link href="/sectores" className="btn-secondary">Ver sectores</Link>
          </div>
        </div>
        <div className="relative">
          <div className="card">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-muted">Web</div>
              <div className="p-4 rounded-lg bg-muted">WhatsApp</div>
              <div className="p-4 rounded-lg bg-muted">Redes</div>
              <div className="p-4 rounded-lg bg-muted">CRM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
