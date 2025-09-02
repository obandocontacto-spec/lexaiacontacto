"use client"
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadInput, companySizes } from '@/lib/schemas/lead'
import { interests } from '@/content/config'
import { useRouter, useSearchParams } from 'next/navigation'

export default function LeadForm() {
  const router = useRouter()
  const params = useSearchParams()
  const [loading, setLoading] = useState(false)

  const defaultValues = useMemo<Partial<LeadInput>>(() => ({
    utm_source: params.get('utm_source') || undefined,
    utm_medium: params.get('utm_medium') || undefined,
    utm_campaign: params.get('utm_campaign') || undefined,
  }), [params])

  const { register, handleSubmit, formState: { errors, isValid, isSubmitting }, setValue } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: 'onChange',
    defaultValues: defaultValues as any
  })

  useEffect(() => {
    // Keep UTM updated if URL changes
    setValue('utm_source', params.get('utm_source') || undefined)
    setValue('utm_medium', params.get('utm_medium') || undefined)
    setValue('utm_campaign', params.get('utm_campaign') || undefined)
  }, [params, setValue])

  const onSubmit = async (data: LeadInput) => {
    setLoading(true)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) {
        console.error(await res.text())
        alert('No se pudo enviar el formulario. Inténtalo de nuevo.')
        return
      }
      router.push('/gracias')
    } catch (e) {
      alert('Error de red. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card" aria-labelledby="lead-form-title">
      <h2 id="lead-form-title" className="font-manrope text-2xl font-bold">Solicita una demo</h2>
      <p className="mt-1 text-sm text-muted-foreground">Te contactaremos pronto. Campos marcados con * son obligatorios.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name">Nombre completo *</label>
          <input id="name" type="text" autoComplete="name" {...register('name')} aria-invalid={!!errors.name} />
          {errors.name && <p role="alert" className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email">Correo *</label>
          <input id="email" type="email" autoComplete="email" {...register('email')} aria-invalid={!!errors.email} />
          {errors.email && <p role="alert" className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="company">Empresa *</label>
          <input id="company" type="text" autoComplete="organization" {...register('company')} aria-invalid={!!errors.company} />
          {errors.company && <p role="alert" className="mt-1 text-sm text-red-600">{errors.company.message}</p>}
        </div>
        <div>
          <label htmlFor="company_size">Tamaño de empresa *</label>
          <select id="company_size" {...register('company_size')} aria-invalid={!!errors.company_size}>
            <option value="" disabled selected>Selecciona</option>
            {companySizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.company_size && <p role="alert" className="mt-1 text-sm text-red-600">{errors.company_size.message}</p>}
        </div>
        <div>
          <label htmlFor="interest">Interés principal *</label>
          <select id="interest" {...register('interest')} aria-invalid={!!errors.interest}>
            <option value="" disabled selected>Selecciona</option>
            {interests.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          {errors.interest && <p role="alert" className="mt-1 text-sm text-red-600">{errors.interest.message}</p>}
        </div>
        <div>
          <label htmlFor="phone">Teléfono</label>
          <input id="phone" type="text" autoComplete="tel" {...register('phone')} />
          {errors.phone && <p role="alert" className="mt-1 text-sm text-red-600">{errors.phone.message as string}</p>}
        </div>
        <div>
          <label htmlFor="website">Sitio web</label>
          <input id="website" type="text" autoComplete="url" placeholder="https://" {...register('website')} />
          {errors.website && <p role="alert" className="mt-1 text-sm text-red-600">{errors.website.message as string}</p>}
        </div>
      </div>

      <input type="hidden" {...register('utm_source')} />
      <input type="hidden" {...register('utm_medium')} />
      <input type="hidden" {...register('utm_campaign')} />

      <div className="mt-6 flex items-center gap-3">
        <button className="btn-primary" type="submit" disabled={!isValid || isSubmitting || loading}>
          {loading ? 'Enviando…' : 'Enviar'}
        </button>
        <span className="text-sm text-muted-foreground">Sin spam. Te contactaremos sólo para coordinar la demo.</span>
      </div>
    </form>
  )
}
