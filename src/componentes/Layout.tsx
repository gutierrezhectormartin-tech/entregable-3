import { Outlet } from 'react-router'
import Footer from './Footer'
import Header from './Header'

// Layout route: lo que se repite en todas las páginas.
// <Outlet /> es el hueco donde React Router pone la página de la URL actual
function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
