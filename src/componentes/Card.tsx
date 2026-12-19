import { Link } from 'react-router'
import { NOMBRES_GENERO } from '../esquemas/serie.esquema'
import type { Serie } from '../tipos/api'
import BotonFavorito from './BotonFavorito'
import Etiqueta from './Etiqueta'

interface CardProps {
  serie: Serie
  destacada?: boolean
  esFavorita: boolean
  onAlternarFavorita: (id: number) => void
}

function Card({ serie, destacada = false, esFavorita, onAlternarFavorita }: CardProps) {
  const esClasica = serie.anio < 2000
  const esLarga = serie.episodios >= 100

  return (
    <article className={destacada ? 'card destacada' : 'card'}>
      <h3>{serie.titulo}</h3>
      <p>
        {serie.anio} · {serie.estudio.nombre}
      </p>
      <p>
        {NOMBRES_GENERO[serie.genero]} · {serie.episodios} episodios
      </p>
      {esClasica && <Etiqueta>Clásica</Etiqueta>}
      {esLarga ? (
        <Etiqueta tono="alerta">Larga</Etiqueta>
      ) : (
        <Etiqueta tono="exito">Para maratonear</Etiqueta>
      )}
      <div className="acciones">
        <BotonFavorito activa={esFavorita} onAlternar={() => onAlternarFavorita(serie.id)} />
        <Link to={`/series/${serie.id}`}>Ver detalle</Link>
      </div>
    </article>
  )
}

export default Card
