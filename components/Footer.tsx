import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-base py-10 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground">© {new Date().getFullYear()} LexaIA. Todos los derechos reservados.</p>
        <nav className="flex items-center gap-6">
          <Link href="/privacidad" className="hover:opacity-80">Privacidad</Link>
          <Link href="/terminos" className="hover:opacity-80">Términos</Link>
          <a href="mailto:contacto@lexaia.com" className="hover:opacity-80">contacto@lexaia.com</a>
        </nav>
      </div>
    </footer>
  )
}
