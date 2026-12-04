import { useRef, useState } from 'react'
import { enlaceCotizador, rutaPagina } from '../../app/navegacion'
import Icono, { type NombreIcono } from '../../componentes/Icono'
import galpon from '../../assets/obras/galpon-minas.jpg'
import cabana from '../../assets/obras/modelo-cabana-cocina.jpg'
import estructura from '../../assets/obras/vivienda-steel-framing-concepto.jpg'
import modulo from '../../assets/obras/modulo-fachada-movil.jpg'
import { servicios, serviciosComplementarios, type ServicioId } from './datos'
import './PaginaServicios.css'

const fichas: Record<ServicioId, {
  icono: NombreIcono
  foto: string
  alt: string
  pie: string
  proyecto: string
  clave: string
}> = {
  galpones: {
    icono: 'galpon',
    foto: galpon,
    alt: 'Galpón de chapa y madera con portón y alero',
    pie: 'Galpón de 12 × 12 m',
    proyecto: 'minas',
    clave: 'Dejá previsto el ancho del portón y el espacio para circular con el vehículo o la maquinaria más grande.',
  },
  contenedores: {
    icono: 'contenedor',
    foto: cabana,
    alt: 'Interior con cocina y living integrados del Modelo Cabaña',
    pie: 'Interior del Modelo Cabaña',
    proyecto: 'cabana',
    clave: 'Revisá el recorrido desde la calle hasta el punto de descarga antes de definir la ubicación del módulo.',
  },
  'steel-framing': {
    icono: 'estructura',
    foto: estructura,
    alt: 'Ejemplo ilustrativo de una vivienda con techo a dos aguas y revestimiento claro',
    pie: 'Ejemplo ilustrativo · Imagen generada con IA',
    proyecto: 'steel-framing-concepto',
    clave: 'Definí primero la distribución y las aberturas. Eso orienta las decisiones de aislación y terminaciones.',
  },
  construccion: {
    icono: 'herramientas',
    foto: modulo,
    alt: 'Módulo de hierro con revestimiento negro y deck de madera',
    pie: 'Fachada de un módulo de hierro',
    proyecto: 'modulo-hierro',
    clave: 'Separá lo que querés conservar, reparar y construir para poder comparar presupuestos con el mismo alcance.',
  },
}

export default function PaginaServicios() {
  const [activo, setActivo] = useState<ServicioId>('galpones')
  const botones = useRef<(HTMLButtonElement | null)[]>([])

  function seleccionar(indice: number) {
    setActivo(servicios[indice].id)
    botones.current[indice]?.focus()
  }

  return (
    <>
      <section className="servicios-portada" aria-labelledby="titulo-servicios">
        <div className="contenedor">
          <h1 className="titulo-pagina" id="titulo-servicios">Servicios de construcción</h1>
          <p>Elegí qué querés construir. Explorá un ejemplo y revisá qué conviene tener definido antes de cotizar.</p>
        </div>
      </section>

      <section className="seccion servicios-explorador" aria-labelledby="titulo-explorador">
        <div className="contenedor">
          <h2 id="titulo-explorador">¿Qué querés construir?</h2>
          <div className="servicios-opciones" role="tablist" aria-labelledby="titulo-explorador">
            {servicios.map(({ id, nombre }, indice) => (
              <button
                className="servicio-opcion"
                type="button"
                role="tab"
                id={'servicio-' + id}
                key={id}
                aria-controls={'vista-' + id}
                aria-selected={activo === id}
                tabIndex={activo === id ? 0 : -1}
                ref={(boton) => { botones.current[indice] = boton }}
                onClick={() => setActivo(id)}
                onKeyDown={(event) => {
                  const ultimo = servicios.length - 1
                  const destinos: Record<string, number> = {
                    ArrowLeft: indice === 0 ? ultimo : indice - 1,
                    ArrowRight: indice === ultimo ? 0 : indice + 1,
                    Home: 0,
                    End: ultimo,
                  }
                  const destino = destinos[event.key]

                  if (typeof destino === 'number') {
                    event.preventDefault()
                    seleccionar(destino)
                  }
                }}
              >
                <Icono nombre={fichas[id].icono} />
                {nombre}
              </button>
            ))}
          </div>

          {servicios.map(({ id, nombre, descripcion, datos }) => {
            const ficha = fichas[id]
            return (
              <div
                className="servicio-vista"
                id={'vista-' + id}
                key={id}
                role="tabpanel"
                aria-labelledby={'servicio-' + id}
                tabIndex={0}
                hidden={activo !== id}
              >
                <div className="servicio-contenido">
                  <h3>{nombre}</h3>
                  <div className="servicio-acciones">
                    <a className="boton boton-primario" href={enlaceCotizador({ servicio: id })}>Probar en el cotizador</a>
                    <a className="enlace-con-icono" href={rutaPagina('trabajos') + '?proyecto=' + ficha.proyecto}>
                      <Icono nombre="foto" />
                      {id === 'steel-framing' ? 'Ver ejemplo ilustrativo' : 'Ver proyecto'}
                    </a>
                  </div>
                  <p>{descripcion}</p>
                  <div className="servicio-clave">
                    <Icono nombre="regla" />
                    <div>
                      <h4>Antes de cotizar</h4>
                      <p>{ficha.clave}</p>
                    </div>
                  </div>
                  <p className="servicio-datos"><strong>Qué tener a mano</strong><br />{datos}</p>
                </div>
                <figure className="servicio-imagen" data-servicio={id}>
                  <img src={ficha.foto} alt={ficha.alt} loading={id === 'galpones' ? 'eager' : 'lazy'} />
                  <figcaption>{ficha.pie}</figcaption>
                </figure>
              </div>
            )
          })}

          <section className="servicios-complementarios" aria-labelledby="titulo-complementarios">
            <div>
              <h2 id="titulo-complementarios">Completá tu obra</h2>
              <p>Explorá las instalaciones y terminaciones que podés sumar al alcance.</p>
            </div>
            <div className="complementarios-acordeon">
              {serviciosComplementarios.map(({ nombre, datos }) => (
                <details key={nombre}>
                  <summary>{nombre}</summary>
                  <p>{datos}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  )
}
