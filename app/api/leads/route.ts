import { NextResponse } from 'next/server'
import { z } from 'zod'
import { leadSchema } from '@/lib/schemas/lead'
import { createServerClient } from '@/lib/supabase/server'
import crypto from 'crypto'
import { site } from '@/content/config'
import { sendLeadEmail } from '@/lib/email'

export const runtime = 'nodejs'

const requestSchema = leadSchema

export async function POST(request: Request) {
  const supabase = createServerClient()
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const data = parsed.data

  const headers = new Headers(request.headers)
  const ua = headers.get('user-agent') || undefined
  const xff = headers.get('x-forwarded-for') || ''
  const ip = (xff.split(',')[0] || '').trim() || undefined
  const salt = process.env.IP_HASH_SALT || ''
  const ip_hash = ip ? crypto.createHash('sha256').update(`${ip}:${salt}`).digest('hex') : undefined

  try {
    const { error } = await supabase.from('leads').insert({
      name: data.name,
      email: data.email,
      company: data.company,
      company_size: data.company_size,
      interest: data.interest,
      phone: data.phone,
      website: data.website,
      utm_source: data.utm_source,
      utm_medium: data.utm_medium,
      utm_campaign: data.utm_campaign,
      user_agent: ua,
      ip_hash,
    })

    if (error) {
      console.error('[leads] insert error', error)
      return NextResponse.json({ error: 'Insert failed' }, { status: 500 })
    }

    try {
      await sendLeadEmail(
        site.contactEmail,
        'Nuevo lead - LexaIA',
        `<h2>Nuevo lead</h2>
         <p><strong>Nombre:</strong> ${data.name}</p>
         <p><strong>Email:</strong> ${data.email}</p>
         <p><strong>Empresa:</strong> ${data.company} (${data.company_size})</p>
         <p><strong>Interés:</strong> ${data.interest}</p>
         ${data.phone ? `<p><strong>Teléfono:</strong> ${data.phone}</p>` : ''}
         ${data.website ? `<p><strong>Sitio:</strong> ${data.website}</p>` : ''}
         ${(data.utm_source || data.utm_medium || data.utm_campaign) ? `<p><strong>UTM:</strong> ${[data.utm_source, data.utm_medium, data.utm_campaign].filter(Boolean).join(' / ')}</p>` : ''}
        `
      )
    } catch (e) {
      console.log('[leads] email skipped or failed')
    }

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[leads] unexpected error', e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
