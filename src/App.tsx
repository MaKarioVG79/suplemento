
import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'

// Enrutador principal: define las 3 páginas base y facilita agregar más.
export default function App() {
  return (
    <div>
      {/* Header persistente */}
      <Header />
      {/* Contenido */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/contacto" element={<Contact />} />
        {/* Para agregar una nueva página: <Route path="/nueva" element={<Nueva />} /> */}
      </Routes>
      {/* Footer persistente */}
      <Footer />
    </div>
  )
}
