import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import FloatingActions from './FloatingActions.jsx'
import HackerMode from './HackerMode.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useReveal(pathname)

  return (
    <div className="layout">
      <Header />
      <main className="layout__main page-enter" key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <HackerMode />
    </div>
  )
}
