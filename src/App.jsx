import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Formulario from './components/Formulario'
import Home from './components/Home'
import Imagenes from './components/Imagenes'
import Menu from './components/Menu'
import NoEncontrada from './components/NoEncontrada'

function App() {
  return (
    <BrowserRouter>
      <div className="container py-4">
        <Menu />
        <main className="mt-4 p-4 bg-light rounded shadow-sm">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/formulario" element={<Formulario />} />
            <Route path="/imagenes" element={<Imagenes />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
