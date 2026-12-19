import { z } from 'zod'

z.config(z.locales.es()) // Mensajes de error de Zod en español

// Copiado de la API (Entregable_2: src/tipos.ts y src/esquemas/series.esquema.ts)
export const GENEROS = [
  'accion',
  'aventura',
  'comedia',
  'drama',
  'fantasia',
  'misterio',
  'ciencia-ficcion',
] as const

export type Genero = (typeof GENEROS)[number]

// Cómo se muestra cada género en pantalla
export const NOMBRES_GENERO: Record<Genero, string> = {
  accion: 'Acción',
  aventura: 'Aventura',
  comedia: 'Comedia',
  drama: 'Drama',
  fantasia: 'Fantasía',
  misterio: 'Misterio',
  'ciencia-ficcion': 'Ciencia ficción',
}

export const esquemaSerie = z.object({
  titulo: z.string().trim().min(1),
  anio: z.number().int().min(1917),
  genero: z.enum(GENEROS),
  episodios: z.number().int().positive(),
  estudioId: z.number({ error: 'Elegí un estudio' }).int().positive(),
})

export type SerieEntrada = z.infer<typeof esquemaSerie>
