import Icono from '../componentes/Icono'
import { rutaPagina } from '../app/navegacion'
import portada from '../assets/obras/modulo-fachada.jpg'
import portadaMovil from '../assets/obras/modulo-fachada-movil.jpg'

const pasos = [
  { titulo: 'Ubicá la obra', texto: 'Anotá la localidad y sacá fotos del terreno y del acceso desde la calle. Con esos datos se puede consultar la cobertura y evaluar cómo entrarían los materiales o un módulo.', icono: 'foto' },
  { titulo: 'Definí el uso y las medidas', texto: 'Pensá cómo vas a usar el espacio y medí el ancho y el largo aproximados. Para un galpón, incluí la altura y qué tiene que pasar por el portón.', icono: 'regla' },
  { titulo: 'Separá lo que querés incluir', texto: 'Armá una lista de lo imprescindible, como la base, las instalaciones o las terminaciones. Pedí que el presupuesto detalle qué tareas y materiales abarca.', icono: 'herramientas' },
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
              <a className="enlace-con-icono" href={rutaPagina('cotizador')}><Icono nombre="regla" />Calcular superficie</a>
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
              <a href={rutaPagina('trabajos') + '?proyecto=modulo-hierro'}>Ver este trabajo</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="seccion" aria-labelledby="titulo-pasos">
        <div className="contenedor">
          <h2 id="titulo-pasos">Qué preparar antes de pedir presupuesto</h2>
          <div className="pasos" data-entrada>
            {pasos.map(({ titulo, texto, icono }) => (
              <article className="paso" key={titulo}>
                <span className="icono-recuadro"><Icono nombre={icono} /></span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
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

