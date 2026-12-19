import { Link, useNavigate, useParams } from 'react-router'
import FormularioSerie from '../componentes/FormularioSerie'
import { useFetch } from '../hooks/useFetch'
import { usePedidoConToken } from '../hooks/usePedidoConToken'
import { API_URL, type Serie } from '../tipos/api'

function EditarSerie() {
  const { id } = useParams()
  const navigate = useNavigate()
  const pedir = usePedidoConToken()
  const { data, cargando, error, reintentar } = useFetch<Serie>(`${API_URL}/series/${id}`)

  if (cargando) return <p>Cargando serie...</p>
  if (error || !data) {
    return (
      <p>
        {error}{' '}
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>{' '}
        <Link to="/">Volver al catálogo</Link>
      </p>
    )
  }

  // El formulario empieza con los datos actuales (sin id ni el objeto estudio)
  const { titulo, anio, genero, episodios, estudioId } = data

  return (
    <>
      <Link to={`/series/${data.id}`}>← Volver al detalle</Link>
      <FormularioSerie
        titulo={`Editar "${data.titulo}"`}
        textoBoton="Guardar cambios"
        valoresIniciales={{ titulo, anio, genero, episodios, estudioId }}
        onEnviar={(datos) => pedir(`/series/${data.id}`, 'PUT', datos)} // PUT: reemplaza todos los campos
        onGuardada={() => navigate(`/series/${data.id}`)}
      />
    </>
  )
}

export default EditarSerie
