import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useFetch } from '../hooks/useFetch'
import {
  esquemaSerie,
  GENEROS,
  NOMBRES_GENERO,
  type SerieEntrada,
} from '../esquemas/serie.esquema'
import { API_URL, ERROR_CONEXION, type ErrorApi, type Estudio, type Lista } from '../tipos/api'

interface FormularioSerieProps {
  titulo: string
  textoBoton: string
  valoresIniciales?: SerieEntrada // Al editar: los datos actuales de la serie
  onEnviar: (datos: SerieEntrada) => Promise<Response> // POST o PUT a la API
  onGuardada: (serie: { id: number }) => void // Qué hacer cuando la API responde ok
}

// Un solo formulario para crear y para editar: solo cambia qué hace al enviar
function FormularioSerie({
  titulo,
  textoBoton,
  valoresIniciales,
  onEnviar,
  onGuardada,
}: FormularioSerieProps) {
  // Los estudios llegan de la API para elegirlos por nombre (y no escribir el id a mano)
  const estudios = useFetch<Lista<Estudio>>(`${API_URL}/estudios`)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaSerie), defaultValues: valoresIniciales })

  async function guardar(datos: SerieEntrada) {
    let respuesta: Response
    try {
      respuesta = await onEnviar(datos)
    } catch {
      setError('root.servidor', { message: ERROR_CONEXION }) // La API está apagada
      return
    }
    if (respuesta.status === 401) return // usePedidoConToken ya mandó al login

    if (!respuesta.ok) {
      const cuerpo: ErrorApi = await respuesta.json()
      setError('root.servidor', { message: cuerpo.error }) // El mensaje general de la API
      for (const [campo, mensajes] of Object.entries(cuerpo.detalles?.fieldErrors ?? {})) {
        setError(campo as keyof SerieEntrada, { message: mensajes?.[0] }) // Cada campo, en su lugar
      }
      return
    }

    onGuardada(await respuesta.json())
  }

  // El <select> de estudios se dibuja recién cuando llegaron, así toma el valor inicial
  if (estudios.cargando) return <p>Cargando estudios...</p>
  if (estudios.error) {
    return (
      <p>
        {estudios.error}{' '}
        <button type="button" onClick={estudios.reintentar}>
          Reintentar
        </button>
      </p>
    )
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(guardar)} noValidate>
      <h2>{titulo}</h2>
      <label>
        Título
        <input {...register('titulo')} />
      </label>
      {errors.titulo && <p className="error">{errors.titulo.message}</p>}

      <label>
        Año de estreno
        <input type="number" {...register('anio', { valueAsNumber: true })} />
      </label>
      {errors.anio && <p className="error">{errors.anio.message}</p>}

      <label>
        Género
        <select {...register('genero')}>
          {GENEROS.map((genero) => (
            <option key={genero} value={genero}>
              {NOMBRES_GENERO[genero]}
            </option>
          ))}
        </select>
      </label>
      {errors.genero && <p className="error">{errors.genero.message}</p>}

      <label>
        Episodios
        <input type="number" {...register('episodios', { valueAsNumber: true })} />
      </label>
      {errors.episodios && <p className="error">{errors.episodios.message}</p>}

      <label>
        Estudio
        <select {...register('estudioId', { valueAsNumber: true })}>
          <option value="">Elegí un estudio</option>
          {estudios.data?.items.map((estudio) => (
            <option key={estudio.id} value={estudio.id}>
              {estudio.nombre} ({estudio.pais})
            </option>
          ))}
        </select>
      </label>
      {errors.estudioId && <p className="error">{errors.estudioId.message}</p>}

      {errors.root?.servidor && <p className="error">{errors.root.servidor.message}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Guardando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormularioSerie
