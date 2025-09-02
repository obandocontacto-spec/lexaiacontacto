import Link from 'next/link'
import Image from 'next/image'
import ThemeToggle from '@/components/ThemeToggle'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-base h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Ir a inicio">
          <Image src="/brand/lexaia-logo-dark.svg" alt="LexaIA" width={120} height={24} className="block dark:hidden" />
          <Image src="/brand/lexaia-logo-light.svg" alt="LexaIA" width={120} height={24} className="hidden dark:block" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/sectores" className="hover:opacity-80">Sectores</Link>
          <Link href="/#como-funciona" className="hover:opacity-80">Cómo funciona</Link>
          <Link href="/#beneficios" className="hover:opacity-80">Beneficios</Link>
          <Link href="/#casos" className="hover:opacity-80">Casos de uso</Link>
          <Link href="/contacto" className="hover:opacity-80">Contacto</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/#lead-form" className="btn-primary">Empezar gratis</Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
