import type { ReactNode } from 'react'

interface SeccionProps {
  titulo: string
  children: ReactNode
}

function Seccion({ titulo, children }: SeccionProps) {
  return (
    <section className="seccion">
      <h2>{titulo}</h2>
      {children}
    </section>
  )
}

export default Seccion
