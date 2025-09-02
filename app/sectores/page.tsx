import { sectors } from '@/content/config'
import Link from 'next/link'

export const metadata = { title: 'Sectores' }

export default function SectoresPage() {
  return (
    <section className="section">
      <div className="container-base">
        <div className="flex items-end justify-between gap-4">
          <h1 className="font-manrope text-4xl font-bold">Sectores</h1>
          <Link href="/#lead-form" className="btn-primary">Empezar gratis</Link>
        </div>
        <p className="mt-2 text-muted-foreground">Soluciones generalistas con IA y automatización para distintos contextos, incluyendo subnichos como Hoteles y Restaurantes.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((s) => (
            <div key={s} className="card">
              <h3 className="font-semibold">{s}</h3>
              <ul className="mt-3 text-sm text-muted-foreground list-disc pl-5 space-y-1">
                <li>Atención en web y canales sociales</li>
                <li>Integraciones con CRM</li>
                <li>Flujos y automatización</li>
                <li>Analítica y reporting</li>
              </ul>
              <div className="mt-4">
                <Link href="/#lead-form" className="btn-secondary">Quiero saber más</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
