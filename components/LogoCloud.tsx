export default function LogoCloud() {
  const logos = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']
  return (
    <section className="section">
      <div className="container-base">
        <p className="text-center text-sm text-muted-foreground">Confiado por equipos en múltiples sectores</p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center opacity-70">
          {logos.map((l) => (
            <div key={l} className="h-8 bg-muted rounded" aria-hidden />
          ))}
        </div>
      </div>
    </section>
  )
}
