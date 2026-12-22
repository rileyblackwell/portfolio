import { useEffect } from 'react'
import { Link, Route, Routes, useLocation, useMatch } from 'react-router'
import Footer from './components/Footer'
import Nav from './components/Nav'
import BreadboardComputer from './pages/BreadboardComputer'
import Contact from './pages/Contact'
import FantasyFootball from './pages/FantasyFootball'
import Home from './pages/Home'
import Imagi from './pages/Imagi'
import Resume from './pages/Resume'
import Skills from './pages/Skills'

/** Starts each page at the top, or at the section named in the address. */
function useScrollToPlace() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
}

export default function App() {
  useScrollToPlace()
  // The contact page already has everything the footer offers.
  const onContactPage = useMatch('/contact')
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/imagi" element={<Imagi />} />
        <Route path="/projects/fantasy-football" element={<FantasyFootball />} />
        <Route path="/projects/breadboard-computer" element={<BreadboardComputer />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!onContactPage && <Footer />}
    </>
  )
}

function NotFound() {
  return (
    <main className="wrap section stack">
      <h1>This page doesn’t exist</h1>
      <Link className="button" to="/">Go to the home page</Link>
    </main>
  )
}
