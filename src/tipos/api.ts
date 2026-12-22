import type { Genero, SerieEntrada } from '../esquemas/serie.esquema'

// Lo que devuelve la API de series de anime (Entregable_2)
export const API_URL = import.meta.env.VITE_API_URL

// Cuando fetch falla sin respuesta (la API está apagada o no se puede llegar)
export const ERROR_CONEXION = 'No se pudo conectar con la API. Revisá que esté corriendo.'

export type Estudio = { id: number; nombre: string; pais: string }

// GET /api/series/:id y cada item de GET /api/series traen el estudio con include
export type Serie = {
  id: number
  titulo: string
  anio: number
  genero: Genero
  episodios: number
  estudioId: number
  estudio: Estudio
}

// GET /api/series (paginado)
export type Pagina<T> = {
  total: number
  pagina: number
  limite: number
  items: T[]
}

// GET /api/estudios
export type Lista<T> = { total: number; items: T[] }

// Lo que responde la API cuando algo sale mal (manejarErrores y validar)
export type ErrorApi = {
  error: string
  detalles?: { fieldErrors: Partial<Record<keyof SerieEntrada, string[]>> }
}
