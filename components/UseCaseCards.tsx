import { useCases } from '@/content/config'

export default function UseCaseCards() {
  return (
    <section id="casos" className="section">
      <div className="container-base">
        <h2 className="font-manrope text-3xl md:text-4xl font-bold">Casos de uso</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((c) => (
            <div key={c.title} className="card">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
