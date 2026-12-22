import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../auth/sesion'
import { NOMBRES_GENERO } from '../esquemas/serie.esquema'
import { useFetch } from '../hooks/useFetch'
import { usePedidoConToken } from '../hooks/usePedidoConToken'
import { API_URL, ERROR_CONEXION, type ErrorApi, type Serie } from '../tipos/api'

interface DetalleSerieProps {
  onEliminada: (id: number) => void
}

function DetalleSerie({ onEliminada }: DetalleSerieProps) {
  const { id } = useParams() // /series/3 → id = '3' (siempre texto)
  const navigate = useNavigate()
  const { sesion } = useAuth()
  const pedir = usePedidoConToken()
  const { data, cargando, error, reintentar } = useFetch<Serie>(`${API_URL}/series/${id}`)
  const [borrando, setBorrando] = useState(false)
  const [errorBorrar, setErrorBorrar] = useState<string | null>(null)

  async function eliminar() {
    if (!data || !confirm(`¿Seguro que querés eliminar "${data.titulo}"?`)) return
    setBorrando(true)
    setErrorBorrar(null)
    let respuesta: Response
    try {
      respuesta = await pedir(`/series/${id}`, 'DELETE')
    } catch {
      setErrorBorrar(ERROR_CONEXION) // La API está apagada
      setBorrando(false)
      return
    }
    if (respuesta.status === 401) return // usePedidoConToken ya mandó al login
    if (!respuesta.ok) {
      const cuerpo: ErrorApi = await respuesta.json()
      setErrorBorrar(cuerpo.error)
      setBorrando(false)
      return
    }
    onEliminada(data.id) // Si era favorita, la saca de la lista
    navigate('/', { replace: true }) // 204: la serie ya no existe, volvemos al catálogo
  }

  return (
    <article className="detalle">
      <Link to="/">← Volver al catálogo</Link>
      {cargando && <p>Cargando detalle...</p>}
      {error && (
        <p>
          {error}{' '}
          <button type="button" onClick={reintentar}>
            Reintentar
          </button>
        </p>
      )}
      {data && !cargando && !error && (
        <>
          <h2>{data.titulo}</h2>
          <p>
            {data.anio} · {data.estudio.nombre} ({data.estudio.pais})
          </p>
          <p>
            {NOMBRES_GENERO[data.genero]} · {data.episodios} episodios
          </p>
          {sesion ? (
            <div className="acciones">
              <Link to={`/series/${data.id}/editar`}>Editar</Link>
              <button type="button" onClick={eliminar} disabled={borrando}>
                {borrando ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          ) : (
            <p>
              <Link to="/login" state={{ desde: `/series/${data.id}` }}>
                Iniciá sesión
              </Link>{' '}
              para editar o eliminar esta serie.
            </p>
          )}
          {errorBorrar && <p className="error">{errorBorrar}</p>}
        </>
      )}
    </article>
  )
}

export default DetalleSerie
