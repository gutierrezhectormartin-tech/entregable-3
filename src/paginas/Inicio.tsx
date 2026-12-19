import { useState } from 'react'
import ListaSeries, { type Vista } from '../componentes/ListaSeries'
import Seccion from '../componentes/Seccion'
import { GENEROS, NOMBRES_GENERO, type Genero } from '../esquemas/serie.esquema'
import { useFetch } from '../hooks/useFetch'
import { API_URL, type Pagina, type Serie } from '../tipos/api'

interface InicioProps {
  favoritas: number[]
  onAlternarFavorita: (id: number) => void
}

function Inicio({ favoritas, onAlternarFavorita }: InicioProps) {
  const [genero, setGenero] = useState<Genero | ''>('')
  const [busqueda, setBusqueda] = useState('')
  const [vista, setVista] = useState<Vista>('grid')

  // El filtro por género lo hace la API (?genero=); al cambiar la URL, useFetch vuelve a pedir
  const filtro = genero ? `&genero=${genero}` : ''
  const { data, cargando, error, reintentar } = useFetch<Pagina<Serie>>(
    `${API_URL}/series?limite=50${filtro}`,
  )

  // La búsqueda por título la hacemos en el navegador, sobre lo que ya llegó
  const series = data?.items ?? []
  const texto = busqueda.trim().toLowerCase()
  const visibles = series.filter((serie) => serie.titulo.toLowerCase().includes(texto))

  return (
    <>
      <div className="barra">
        <span>★ {favoritas.length} favoritas</span>
        <input
          type="search"
          placeholder="Buscar por título"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select value={genero} onChange={(e) => setGenero(e.target.value as Genero | '')}>
          <option value="">Todos los géneros</option>
          {GENEROS.map((g) => (
            <option key={g} value={g}>
              {NOMBRES_GENERO[g]}
            </option>
          ))}
        </select>
        <button type="button" onClick={() => setVista(vista === 'grid' ? 'lista' : 'grid')}>
          {vista === 'grid' ? 'Ver como lista' : 'Ver como grid'}
        </button>
      </div>
      <Seccion titulo={`Catálogo (${visibles.length})`}>
        {cargando && <p>Cargando series...</p>}
        {error && (
          <p>
            {error}{' '}
            <button type="button" onClick={reintentar}>
              Reintentar
            </button>
          </p>
        )}
        {!cargando && !error && (
          <ListaSeries
            series={visibles}
            vista={vista}
            favoritas={favoritas}
            onAlternarFavorita={onAlternarFavorita}
          />
        )}
      </Seccion>
    </>
  )
}

export default Inicio
