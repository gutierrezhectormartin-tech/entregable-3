interface BotonFavoritoProps {
  activa: boolean
  onAlternar: () => void
}

function BotonFavorito({ activa, onAlternar }: BotonFavoritoProps) {
  return (
    <button type="button" onClick={onAlternar}>
      {activa ? '★ Favorita' : '☆ Favorita'}
    </button>
  )
}

export default BotonFavorito
