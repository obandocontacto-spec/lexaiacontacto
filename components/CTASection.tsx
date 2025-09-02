import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="section">
      <div className="container-base text-center">
        <div className="card py-10">
          <h2 className="font-manrope text-3xl md:text-4xl font-bold">Listo para empezar</h2>
          <p className="mt-2 text-muted-foreground">Lanza tu asistente y automatiza hoy mismo.</p>
          <div className="mt-6">
            <Link href="/#lead-form" className="btn-primary">Empezar gratis</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
