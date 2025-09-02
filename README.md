# LexaIA – Landing Page (Next.js 14 + Tailwind + TS)

Landing profesional para LexaIA. Enfoque: asistentes/automatización con IA para atención en web/WhatsApp/redes, integraciones con CRM, flujos y analítica. Sin referencias a agentes de llamadas.

## Stack
- Next.js 14 (App Router), React 18, TypeScript estricto
- Tailwind CSS
- React Hook Form + Zod
- Supabase JS (SERVICE_ROLE sólo en API)
- Nodemailer opcional para notificaciones

## Rutas
- `/` Home: Hero, Cómo funciona, Beneficios, Casos de uso, Sectores (incluye Hoteles y Restaurantes), Testimonios, Formulario de Leads, FAQ y CTA
- `/sectores` Grid de sectores priorizados
- `/contacto` Formulario principal (también ancla `/#lead-form`)
- `/gracias` Confirmación post‑envío
- `/privacidad`, `/terminos` Legales (placeholder)

## Variables de entorno
Copia `.env.example` a `.env.local` y ajusta:

```
NEXT_PUBLIC_SITE_URL=https://lexaia.com
NEXT_PUBLIC_SUPABASE_URL=https://ypojopocmscftykbdhem.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
IP_HASH_SALT=pon-aqui-un-salt-aleatorio
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM="LexaIA <no-reply@lexaia.com>"
```

## Supabase
- URL del proyecto: https://ypojopocmscftykbdhem.supabase.co
- Crea la tabla si no existe:

```sql
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text not null,
  company_size text not null,
  interest text not null,
  phone text,
  website text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  user_agent text,
  ip_hash text
);
```

- Activa RLS y permite inserción sólo mediante `service_role` desde la API. El cliente no usa `service_role`.

## Desarrollo
```
# instalar deps
pnpm i  # o npm i / bun install

# levantar en dev
pnpm dev

# lint y types
pnpm lint
pnpm typecheck

# build
pnpm build
```

Scripts equivalentes disponibles con npm/bun.

## Configuración de contenido y estilos
- Contenido editable en `content/config.ts` (tagline, sectores, intereses, etc.)
- Colores y tipografías mediante variables CSS en `app/globals.css`
- Fuentes: Inter (UI) y Manrope (headings) vía `next/font`
- Modo claro/oscuro con `ThemeToggle`

## Formulario de Leads
- Validación en cliente y servidor con Zod
- Captura automática de `utm_source`, `utm_medium`, `utm_campaign`
- En servidor se añade `user_agent` y `ip_hash` (sha256 + salt)
- Inserción segura en Supabase usando `service_role` en `/api/leads`
- Redirección a `/gracias` al éxito
- Si SMTP está configurado, envía correo a `contacto@lexaia.com`

## SEO, Perf y A11y
- Metadatos OG/Twitter y `app/robots.ts`, `app/sitemap.ts`
- Tipografía optimizada con `next/font`
- Alto contraste, focus states, etiquetas y ARIA adecuados

## Assets
- Logos SVG en `public/brand/` (dark y light)
- Favicons en `public/` (`favicon.svg` + `favicon.ico`)
- Iconos de app básicos (`icon-192.png`, `icon-512.png`)

## Despliegue
- Recomendado: Vercel
- Configura variables de entorno del proyecto (ver `.env.example`)

## Nota
- No se hace ninguna mención a agentes de llamadas. El foco es asistencia/automatización en canales digitales, integraciones y analítica.
