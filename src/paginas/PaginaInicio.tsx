import Icono from '../componentes/Icono'
import { rutaPagina } from '../app/navegacion'
import portada from '../assets/obras/modulo-fachada.jpg'
import portadaMovil from '../assets/obras/modulo-fachada-movil.jpg'

const pasos = [
  { titulo: 'Definí qué necesitás', texto: 'Pensá cómo vas a usar el espacio y conocé los sistemas de construcción disponibles.', pagina: 'servicios', icono: 'herramientas', enlace: 'Comparar servicios' },
  { titulo: 'Mirá ejemplos reales', texto: 'Recorré fotos de galpones, módulos y viviendas. Podés usar sus medidas como punto de partida.', pagina: 'trabajos', icono: 'foto', enlace: 'Explorar trabajos' },
  { titulo: 'Prepará las medidas', texto: 'Calculá los metros cuadrados y revisá qué datos conviene reunir antes de pedir un presupuesto.', pagina: 'cotizador', icono: 'regla', enlace: 'Abrir el cotizador' },
] as const

export default function PaginaInicio() {
  return (
    <>
      <section className="portada" aria-labelledby="titulo-portada">
        <div className="contenedor portada-layout">
          <div className="portada-texto">
            <h1 id="titulo-portada">Construimos galpones <span>y viviendas a medida.</span></h1>
            <p>Casas con contenedores, steel framing y construcción general, con servicios para completar tu obra.</p>
            <div className="portada-acciones">
              <a className="boton boton-primario" href={rutaPagina('trabajos')}><Icono nombre="foto" />Explorar trabajos</a>
              <a className="boton boton-secundario" href={rutaPagina('cotizador')}><Icono nombre="regla" />Calcular superficie</a>
            </div>
          </div>
          <figure className="portada-foto">
            <img
              src={portada}
              alt="Fachada del módulo de hierro con chapa negra, ventanal y deck de madera"
              width="1320"
              height="990"
              srcSet={portadaMovil + ' 720w, ' + portada + ' 1320w'}
              sizes="(max-width: 42rem) calc(100vw - 2rem), (max-width: 80rem) 50vw, 40rem"
              fetchPriority="high"
            />
            <figcaption>
              <span>Módulo de hierro</span>
              <a className="boton" href={rutaPagina('trabajos') + '?proyecto=modulo-hierro'}>Ver este trabajo</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="seccion" aria-labelledby="titulo-pasos">
        <div className="contenedor">
          <h2 id="titulo-pasos">¿Por dónde empezar?</h2>
          <div className="pasos" data-entrada>
            {pasos.map(({ titulo, texto, pagina, enlace, icono }) => (
              <article className="paso" key={pagina}>
                <span className="icono-recuadro"><Icono nombre={icono} /></span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
                <a href={rutaPagina(pagina)}>{enlace}</a>
              </article>
            ))}
          </div>
          <p className="enlace-guia">
            ¿Todavía estás evaluando el terreno o el presupuesto? <a href={rutaPagina('preguntas')}>Revisá las preguntas frecuentes</a>.
          </p>
        </div>
      </section>
    </>
  )
}

