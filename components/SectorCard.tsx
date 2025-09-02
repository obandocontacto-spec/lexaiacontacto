import { sectors, subSectorsHighlight } from '@/content/config'
import Link from 'next/link'

export function SectorsHome() {
  return (
    <section id="sectores" className="section section-muted">
      <div className="container-base">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-manrope text-3xl md:text-4xl font-bold">Sectores</h2>
          <Link href="/sectores" className="btn-secondary">Ver todos</Link>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subSectorsHighlight.map((s) => (
            <div key={s.name} className="card">
              <h3 className="font-semibold">{s.name}</h3>
              <p className="mt-2 text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-sm text-muted-foreground">Y más: {sectors.filter(s => !subSectorsHighlight.some(h => h.name===s)).join(', ')}.</div>
      </div>
    </section>
  )
}
