import Link from 'next/link'

export const metadata = { title: 'Gracias' }

export default function GraciasPage() {
  return (
    <section className="section">
      <div className="container-base text-center max-w-2xl">
        <h1 className="font-manrope text-4xl font-bold">¡Gracias!</h1>
        <p className="mt-2 text-muted-foreground">Hemos recibido tu solicitud. Te contactaremos a la brevedad.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/" className="btn-secondary">Volver al inicio</Link>
          <Link href="/sectores" className="btn-primary">Ver sectores</Link>
        </div>
      </div>
    </section>
  )
}
