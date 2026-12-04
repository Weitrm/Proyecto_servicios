import { useEffect, useRef, useState } from 'react'
import PaginaInicio from '../paginas/PaginaInicio'
import PaginaCotizador from '../secciones/cotizador/PaginaCotizador'
import PaginaServicios from '../secciones/servicios/PaginaServicios'
import GaleriaTrabajos from '../secciones/trabajos/GaleriaTrabajos'
import PreguntasFrecuentes from '../paginas/PreguntasFrecuentes'
import Icono from '../componentes/Icono'
import WhatsAppFlotante from '../componentes/WhatsAppFlotante'
import { paginas, rutaPagina, type PaginaId } from './navegacion'
import logo from '../assets/marca/pando-logo.jpg'
import '../estilos/sitio.css'

const instagram = 'https://www.instagram.com/pandocontainers.uy/'

function Encabezado({ pagina }: { pagina: PaginaId }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const botonMenu = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="encabezado"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuAbierto) {
          setMenuAbierto(false)
          botonMenu.current?.focus()
        }
      }}
    >
      <div className="contenedor barra">
        <a href={rutaPagina('inicio')} className="marca" aria-label="Pando Containers, inicio">
          <img src={logo} alt="" width="52" height="52" />
          <span className="marca-texto">
            <strong>Pando</strong>
            <span>Containers</span>
          </span>
        </a>
        <button
          type="button"
          className="boton-menu"
          ref={botonMenu}
          aria-expanded={menuAbierto}
          aria-controls="navegacion-principal"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Menú'}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span className="boton-menu-icono" aria-hidden="true" />
          {menuAbierto ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="navegacion-principal" aria-label="Navegación principal" data-abierto={menuAbierto}>
          {paginas.map(({ id, nombre }) => (
            <a
              key={id}
              className={id === 'cotizador' ? 'nav-cotizador' : undefined}
              href={rutaPagina(id)}
              aria-current={pagina === id ? 'page' : undefined}
            >
              {id === 'cotizador' && <Icono nombre="regla" />}
              {nombre}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function App({ pagina }: { pagina: PaginaId }) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue
        entrada.target.classList.add('en-vista')
        observador.unobserve(entrada.target)
      }
    }, { threshold: 0.15 })

    document.querySelectorAll('[data-entrada]').forEach((elemento) => observador.observe(elemento))

    return () => observador.disconnect()
  }, [])

  const contenido = {
    inicio: <PaginaInicio />,
    servicios: <PaginaServicios />,
    trabajos: <GaleriaTrabajos instagram={instagram} />,
    cotizador: <PaginaCotizador />,
    preguntas: <PreguntasFrecuentes />,
  }

  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <Encabezado pagina={pagina} />

      <main id="contenido" tabIndex={-1}>
        {contenido[pagina]}
      </main>

      <footer className="contacto" id="contacto">
        <div className="contenedor contacto-layout">
          <div>
            <h2>¿Tenés una obra en mente?</h2>
            <p>Encontrá más proyectos de Pando Containers en Instagram.</p>
          </div>
          <a className="boton boton-contacto" href={instagram}><Icono nombre="instagram" />Ver perfil de Instagram</a>
        </div>
      </footer>

      <WhatsAppFlotante instagram={instagram} />
    </>
  )
}

export default App
