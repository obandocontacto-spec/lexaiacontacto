import LeadForm from '@/components/LeadForm'

export const metadata = { title: 'Contacto' }

export default function ContactoPage() {
  return (
    <section className="section">
      <div className="container-base grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h1 className="font-manrope text-4xl font-bold">Contacto</h1>
          <p className="mt-2 text-muted-foreground">Cuéntanos tu necesidad y te contactaremos.</p>
        </div>
        <LeadForm />
      </div>
    </section>
  )
}
