import { useState } from 'react'
import { Route, Routes } from 'react-router'
import RutaProtegida from './auth/RutaProtegida'
import Layout from './componentes/Layout'
import AcercaDe from './paginas/AcercaDe'
import DetalleSerie from './paginas/DetalleSerie'
import EditarSerie from './paginas/EditarSerie'
import Favoritos from './paginas/Favoritos'
import Inicio from './paginas/Inicio'
import Login from './paginas/Login'
import NoEncontrada from './paginas/NoEncontrada'
import NuevaSerie from './paginas/NuevaSerie'
import Registro from './paginas/Registro'

function App() {
  const [favoritas, setFavoritas] = useState<number[]>([])

  function alternarFavorita(id: number) {
    if (favoritas.includes(id)) {
      setFavoritas(favoritas.filter((favorita) => favorita !== id))
    } else {
      setFavoritas([...favoritas, id])
    }
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={<Inicio favoritas={favoritas} onAlternarFavorita={alternarFavorita} />}
        />
        {/* Crear y editar piden sesión: la API exige el JWT */}
        <Route element={<RutaProtegida />}>
          <Route path="series/nueva" element={<NuevaSerie />} />
          <Route path="series/:id/editar" element={<EditarSerie />} />
        </Route>
        <Route path="series/:id" element={<DetalleSerie />} />
        <Route
          path="favoritos"
          element={<Favoritos favoritas={favoritas} onAlternarFavorita={alternarFavorita} />}
        />
        <Route path="acerca" element={<AcercaDe />} />
        <Route path="registro" element={<Registro />} />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
