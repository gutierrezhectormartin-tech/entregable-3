import { useEffect, useState } from 'react'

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
          throw new Error(`La API respondió ${respuesta.status}`)
        }
        const json: T = await respuesta.json()
        setData(json)
      } catch (e) {
        if (controller.signal.aborted) return // Lo cancelamos nosotros: no es un error
        setError(e instanceof Error ? e.message : 'Error desconocido')
      }
      setCargando(false)
    }

    cargar()
    return () => controller.abort()
  }, [url, intento])

  const reintentar = () => setIntento((i) => i + 1)

  return { data, cargando, error, reintentar }
}
