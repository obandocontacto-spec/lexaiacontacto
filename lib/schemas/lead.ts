import { z } from 'zod'
import { interests } from '@/content/config'

export const companySizes = [
  '1-10',
  '11-50',
  '51-200',
  '201-1000',
  '1000+'
] as const

export const leadSchema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre completo'),
  email: z.string().email('Correo inválido'),
  company: z.string().min(2, 'Ingresa el nombre de tu empresa'),
  company_size: z.enum(companySizes),
  interest: z.enum(interests),
  phone: z.string().optional().or(z.literal('')).transform((v) => v || undefined),
  website: z.string().url('URL inválida').optional().or(z.literal('')).transform((v) => v || undefined),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
})

export type LeadInput = z.infer<typeof leadSchema>
