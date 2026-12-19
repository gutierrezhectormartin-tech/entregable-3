import type { ReactNode } from 'react'

interface EtiquetaProps {
  children: ReactNode
  tono?: 'neutro' | 'exito' | 'alerta'
}

function Etiqueta({ children, tono = 'neutro' }: EtiquetaProps) {
  return <span className={`etiqueta ${tono}`}>{children}</span>
}

export default Etiqueta
