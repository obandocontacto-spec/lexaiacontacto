import { benefits, howItWorks } from '@/content/config'

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section section-muted">
      <div className="container-base">
        <h2 className="font-manrope text-3xl md:text-4xl font-bold">Cómo funciona</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {howItWorks.map((f) => (
            <div key={f.title} className="card">
              <h3 className="font-semibold text-lg">{f.title}</h3>
              <p className="mt-2 text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Benefits() {
  return (
    <section id="beneficios" className="section">
      <div className="container-base">
        <h2 className="font-manrope text-3xl md:text-4xl font-bold">Beneficios</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((f) => (
            <div key={f.title} className="card">
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
