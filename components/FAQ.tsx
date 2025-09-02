const faqs = [
  { q: '¿Cómo empiezo?', a: 'Crea tu cuenta y conecta tus canales. En minutos podrás publicar tu asistente.' },
  { q: '¿Qué integraciones soportan?', a: 'CRMs populares, calendarios, pagos y más. Añadimos integraciones según demanda.' },
  { q: '¿Cumplen normativa de privacidad?', a: 'Sí. Ofrecemos controles de acceso, registros y opciones de retención de datos.' },
  { q: '¿Puedo probar gratis?', a: 'Sí. Empieza gratis y escala según tu uso.' },
]

export default function FAQ() {
  return (
    <section className="section">
      <div className="container-base">
        <h2 className="font-manrope text-3xl md:text-4xl font-bold">Preguntas frecuentes</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {faqs.map((f) => (
            <div key={f.q} className="card">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-2 text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
