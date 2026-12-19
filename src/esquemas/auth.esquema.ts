import { z } from 'zod'

// Copiado de la API (Entregable_2: src/esquemas/auth.esquema.ts)
export const esquemaRegistro = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(8).max(72),
})

export type DatosRegistro = z.infer<typeof esquemaRegistro>

export const esquemaLogin = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(1),
})

export type DatosLogin = z.infer<typeof esquemaLogin>
