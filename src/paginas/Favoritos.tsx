import ListaSeries from '../componentes/ListaSeries'
import Seccion from '../componentes/Seccion'
import { useFetch } from '../hooks/useFetch'
import { API_URL, type Pagina, type Serie } from '../tipos/api'

interface FavoritosProps {
  favoritas: number[]
  onAlternarFavorita: (id: number) => void
}

function Favoritos({ favoritas, onAlternarFavorita }: FavoritosProps) {
  const { data, cargando, error } = useFetch<Pagina<Serie>>(`${API_URL}/series?limite=50`)

  const series = data?.items ?? []
  const marcadas = series.filter((serie) => favoritas.includes(serie.id))

  return (
    <Seccion titulo={`Tus favoritas (${marcadas.length})`}>
      {cargando && <p>Cargando series...</p>}
      {error && <p>{error}</p>}
      {!cargando && !error && (
        <ListaSeries
          series={marcadas}
          vista="lista"
          favoritas={favoritas}
          onAlternarFavorita={onAlternarFavorita}
        />
      )}
    </Seccion>
  )
}

export default Favoritos
