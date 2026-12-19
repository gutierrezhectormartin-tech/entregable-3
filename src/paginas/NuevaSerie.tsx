import { useNavigate } from 'react-router'
import FormularioSerie from '../componentes/FormularioSerie'
import { usePedidoConToken } from '../hooks/usePedidoConToken'

function NuevaSerie() {
  const navigate = useNavigate()
  const pedir = usePedidoConToken()

  return (
    <FormularioSerie
      titulo="Nueva serie"
      textoBoton="Guardar"
      onEnviar={(datos) => pedir('/series', 'POST', datos)} // El JWT va en Authorization
      onGuardada={(nueva) => navigate(`/series/${nueva.id}`)} // 201: al detalle de la serie creada
    />
  )
}

export default NuevaSerie
