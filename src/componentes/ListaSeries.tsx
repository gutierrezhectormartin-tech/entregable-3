import type { Serie } from '../tipos/api'
import Card from './Card'

export type Vista = 'grid' | 'lista'

interface ListaSeriesProps {
  series: Serie[]
  vista: Vista
  favoritas: number[]
  onAlternarFavorita: (id: number) => void
}

function ListaSeries({ series, vista, favoritas, onAlternarFavorita }: ListaSeriesProps) {
  if (series.length === 0) {
    return <p>No hay series para mostrar.</p>
  }

  return (
    <div className={`catalogo ${vista}`}>
      {series.map((serie, indice) => (
        <Card
          key={serie.id}
          serie={serie}
          destacada={indice === 0}
          esFavorita={favoritas.includes(serie.id)}
          onAlternarFavorita={onAlternarFavorita}
        />
      ))}
    </div>
  )
}

export default ListaSeries
