import { useEffect, useState } from 'react'
import { ERROR_CONEXION } from '../tipos/api'

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function cargar() {
      setCargando(true)
      setError(null)
      try {
        const respuesta = await fetch(url, { signal: controller.signal })
        if (!respuesta.ok) {
          // La API responde { error: '...' } (por ejemplo 404: "No existe la serie")
          const cuerpo = await respuesta.json().catch(() => null)
          throw new Error(cuerpo?.error ?? `La API respondió ${respuesta.status}`)
        }
        const json: T = await respuesta.json()
        setData(json)
      } catch (e) {
        if (controller.signal.aborted) return // Lo cancelamos nosotros: no es un error
        // TypeError: fetch no llegó a la API (apagada, sin red o bloqueada por CORS)
        if (e instanceof TypeError) setError(ERROR_CONEXION)
        else setError(e instanceof Error ? e.message : 'Error desconocido')
      }
      setCargando(false)
    }

    cargar()
    return () => controller.abort()
  }, [url, intento])

  const reintentar = () => setIntento((i) => i + 1)

  return { data, cargando, error, reintentar }
}
