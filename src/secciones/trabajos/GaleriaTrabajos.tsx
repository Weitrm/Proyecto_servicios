import { useEffect, useRef, useState } from 'react'
import type { DatosCotizacion } from '../cotizador/cotizacion'
import { enlaceCotizador } from '../../app/navegacion'
import Icono from '../../componentes/Icono'
import viviendaConcepto from '../../assets/obras/vivienda-steel-framing-concepto.jpg'
import modulo from '../../assets/obras/modulo-lateral.jpg'
import moduloFrente from '../../assets/obras/modulo-fachada-movil.jpg'
import galpon from '../../assets/obras/galpon-minas.jpg'
import galponLateral from '../../assets/obras/galpon-minas-lateral.jpg'
import cabana from '../../assets/obras/modelo-cabana.jpg'
import cabanaCocina from '../../assets/obras/modelo-cabana-cocina.jpg'
import './GaleriaTrabajos.css'

const etapas = [
  { id: 'estructura', nombre: 'Estructura' },
  { id: 'cerramientos', nombre: 'Cerramientos' },
  { id: 'terminaciones', nombre: 'Terminaciones' },
] as const

type Etapa = (typeof etapas)[number]['id']
type FotoPendiente = { titulo: string; etapa?: Etapa }
type FotoPublicada = FotoPendiente & {
  src: string
  alt: string
  ancho: number
  alto: number
}

type Foto = FotoPublicada | FotoPendiente

type Proyecto = {
  id: string
  categoria: 'galpones' | 'viviendas'
  titulo: string
  detalle: string
  descripcion: string
  fotos: [FotoPublicada, ...Foto[]]
  publicacion?: string
  accion: string
  ejemplo: DatosCotizacion
}

const proyectos: Proyecto[] = [
  {
    id: 'minas',
    categoria: 'galpones',
    titulo: 'Galpón de 12 × 12 m',
    detalle: 'Minas · Avance de obra',
    descripcion: 'Galpón de 5 metros de altura con cerramientos de chapa y madera y un alero de 4 × 12 metros.',
    fotos: [
      { src: galpon, alt: 'Acceso y alero del galpón de chapa y madera en Minas', titulo: 'Acceso y alero', ancho: 760, alto: 950, etapa: 'cerramientos' },
      { src: galponLateral, alt: 'Vista lateral del galpón con un portón amplio y alero exterior', titulo: 'Vista lateral', ancho: 760, alto: 950, etapa: 'cerramientos' },
      { titulo: 'Estructura del galpón', etapa: 'estructura' },
      { titulo: 'Terminaciones del galpón', etapa: 'terminaciones' },
    ],
    publicacion: 'p/DdeeePfnOeG/',
    accion: 'Probar 12 × 12 m',
    ejemplo: { servicio: 'galpones', modeloId: '', ancho: '12', largo: '12', altura: '5' },
  },
  {
    id: 'modulo-hierro',
    categoria: 'viviendas',
    titulo: 'Módulo de 12 × 6 m',
    detalle: 'Módulo de hierro · Obra entregada',
    descripcion: 'Módulo de hierro, madera, chapa y yeso, con techo de isopanel. Destacan el revestimiento oscuro, el deck de madera y las aberturas al frente.',
    fotos: [
      { src: modulo, alt: 'Vista en ángulo del módulo y su deck de madera', titulo: 'Vista en ángulo', ancho: 760, alto: 570, etapa: 'terminaciones' },
      { src: moduloFrente, alt: 'Fachada del módulo con una ventana circular y un ventanal corredizo', titulo: 'Fachada y aberturas', ancho: 720, alto: 540, etapa: 'terminaciones' },
      { titulo: 'Estructura del módulo', etapa: 'estructura' },
      { titulo: 'Cerramientos del módulo', etapa: 'cerramientos' },
    ],
    publicacion: 'p/DdC6z_4m3I2/',
    accion: 'Probar 12 × 6 m',
    ejemplo: { servicio: 'modulos-hierro', modeloId: '', ancho: '6', largo: '12' },
  },
  {
    id: 'cabana',
    categoria: 'viviendas',
    titulo: 'Modelo Cabaña de 48 m²',
    detalle: 'Modelo de vivienda',
    descripcion: 'Vivienda con dos contenedores marítimos y una ampliación central. El modelo publicado incluye dos dormitorios, un baño y cocina integrada.',
    fotos: [
      { src: cabana, alt: 'Interior del Modelo Cabaña con piso de madera, puertas y ventanas', titulo: 'Interior de la vivienda', ancho: 760, alto: 950 },
      { src: cabanaCocina, alt: 'Cocina integrada al living-comedor junto a un ventanal', titulo: 'Cocina y living-comedor', ancho: 760, alto: 950 },
    ],
    publicacion: 'p/Dbwx7gAFlCq/',
    accion: 'Probar este modelo',
    ejemplo: { servicio: 'contenedores', modeloId: 'cabana', ancho: '', largo: '' },
  },
  {
    id: 'steel-framing-concepto',
    categoria: 'viviendas',
    titulo: 'Vivienda en steel framing de 80 m²',
    detalle: 'Ejemplo ilustrativo · Imagen generada con IA',
    descripcion: 'Concepto de una vivienda de 8 × 10 m con techo a dos aguas, alero en el acceso y un ventanal hacia el jardín. Usá las medidas como punto de partida para explorar la superficie.',
    fotos: [
      { src: viviendaConcepto, alt: 'Exterior conceptual de una vivienda de una planta con techo metálico, revestimiento claro y detalles en madera', titulo: 'Exterior conceptual generado con IA', ancho: 1140, alto: 760 },
      { titulo: 'Interior de la vivienda' },
      { titulo: 'Detalles de estructura' },
    ],
    accion: 'Probar 8 × 10 m',
    ejemplo: { servicio: 'steel-framing', modeloId: '', ancho: '8', largo: '10' },
  },
]

const filtros = [
  { id: 'todos', texto: 'Todos' },
  { id: 'galpones', texto: 'Galpones' },
  { id: 'viviendas', texto: 'Viviendas' },
] as const

type Filtro = (typeof filtros)[number]['id']

function DetalleProyecto({
  proyecto,
  publicacion,
  onCerrar,
}: {
  proyecto: Proyecto
  publicacion?: string
  onCerrar: () => void
}) {
  const [indice, setIndice] = useState(0)
  const foto = proyecto.fotos[indice]
  const etapasDisponibles = etapas.filter(({ id }) => proyecto.fotos.some((imagen) => imagen.etapa === id))

  return (
    <>
      <div className="detalle-barra">
        <button type="button" className="boton detalle-cerrar" onClick={onCerrar}>Cerrar</button>
      </div>
      <div className="detalle-proyecto">
        <div className="detalle-visual">
          {etapasDisponibles.length > 0 && (
            <div className="detalle-etapas" role="group" aria-label="Etapas de la obra">
              {etapasDisponibles.map(({ id, nombre }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={foto.etapa === id}
                  onClick={() => setIndice(proyecto.fotos.findIndex((imagen) => imagen.etapa === id))}
                >
                  {nombre}
                </button>
              ))}
            </div>
          )}
          <figure>
            {'src' in foto ? (
              <div className="detalle-foto">
                <img src={foto.src} alt={foto.alt} width={foto.ancho} height={foto.alto} />
              </div>
            ) : (
              <div className="detalle-foto foto-pendiente">
                <Icono nombre="foto" />
                <span>Foto pendiente</span>
              </div>
            )}
            <figcaption aria-live="polite">{foto.titulo}</figcaption>
          </figure>
          <div className="detalle-miniaturas" role="group" aria-label="Fotos del proyecto">
            {proyecto.fotos.map((imagen, posicion) => imagen.etapa === foto.etapa && (
              <button
                key={imagen.titulo}
                type="button"
                aria-pressed={posicion === indice}
                onClick={() => setIndice(posicion)}
              >
                {'src' in imagen ? (
                  <img src={imagen.src} alt="" width="72" height="56" />
                ) : (
                  <span className="miniatura-pendiente"><Icono nombre="foto" /></span>
                )}
                <span className="solo-lectores">{imagen.titulo}{'src' in imagen ? '' : ' · Foto pendiente'}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="detalle-texto">
          <p className="proyecto-detalle">{proyecto.detalle}</p>
          <h3 id="detalle-proyecto-titulo">{proyecto.titulo}</h3>
          <p>{proyecto.descripcion}</p>
          <div className="detalle-acciones">
            <a
              className="boton boton-primario"
              href={enlaceCotizador(proyecto.ejemplo)}
            >
              {proyecto.accion}
            </a>
            {publicacion && (
              <a className="enlace-con-icono" href={publicacion}>
                <Icono nombre="instagram" />
                Ver publicación en Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default function GaleriaTrabajos({ instagram }: { instagram: string }) {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [proyectoId, setProyectoId] = useState(() => new URLSearchParams(window.location.search).get('proyecto'))
  const dialogo = useRef<HTMLDialogElement>(null)
  const proyecto = proyectos.find(({ id }) => id === proyectoId)
  const visibles = proyectos.filter(({ categoria }) => filtro === 'todos' || categoria === filtro)

  useEffect(() => {
    const panel = dialogo.current

    if (proyecto && panel && !panel.open) panel.showModal()
  }, [proyecto])

  return (
    <section className="seccion trabajos" id="trabajos" aria-labelledby="titulo-trabajos">
      <div className="contenedor">
        <div className="trabajos-encabezado" data-entrada>
          <div>
            <h1 className="titulo-pagina" id="titulo-trabajos">Explorá nuestros trabajos</h1>
            <p>Recorré fotos de obras publicadas y explorá un ejemplo ilustrativo.</p>
          </div>
          <div className="trabajos-filtros" role="group" aria-label="Filtrar trabajos por tipo">
            {filtros.map(({ id, texto }) => (
              <button type="button" key={id} aria-pressed={filtro === id} onClick={() => setFiltro(id)}>
                {texto}
              </button>
            ))}
          </div>
        </div>

        <p className="solo-lectores" role="status">
          {visibles.length === 1 ? '1 proyecto disponible' : visibles.length + ' proyectos disponibles'}
        </p>

        <div className="trabajos-lista" key={filtro}>
          {visibles.map(({ id, titulo, detalle, fotos, publicacion }) => (
            <article className="proyecto" key={id} data-ilustrativo={!publicacion}>
              <button type="button" className="proyecto-enlace" onClick={() => setProyectoId(id)} aria-label={'Ver detalle de ' + titulo}>
                <span className="proyecto-foto">
                  <img src={fotos[0].src} alt={fotos[0].alt} width={fotos[0].ancho} height={fotos[0].alto} loading="lazy" decoding="async" />
                </span>
                <span className="proyecto-texto">
                  <span className="proyecto-detalle">{detalle}</span>
                  <span className="proyecto-titulo">{titulo}</span>
                  <span className="proyecto-accion"><Icono nombre="foto" />Ver detalle</span>
                </span>
              </button>
            </article>
          ))}
        </div>
        <aside className="mas-fotos" aria-labelledby="titulo-mas-fotos">
          <h2 id="titulo-mas-fotos">Más fotos de interiores en Instagram</h2>
          <ul>
            <li><a className="enlace-con-icono" href={instagram + 'p/DgIvY3-hWOj/?img_index=4'}><Icono nombre="instagram" />Living-comedor</a></li>
            <li><a className="enlace-con-icono" href={instagram + 'p/DgIvY3-hWOj/?img_index=7'}><Icono nombre="instagram" />Cocina</a></li>
            <li><a className="enlace-con-icono" href={instagram + 'p/DgIvY3-hWOj/?img_index=9'}><Icono nombre="instagram" />Baño</a></li>
          </ul>
        </aside>
      </div>

      <dialog
        className="proyecto-dialogo"
        ref={dialogo}
        aria-labelledby="detalle-proyecto-titulo"
        onClose={() => {
          setProyectoId(null)
          const url = new URL(window.location.href)
          if (url.searchParams.has('proyecto')) {
            url.searchParams.delete('proyecto')
            window.history.replaceState(window.history.state, '', url)
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {proyecto && (
          <DetalleProyecto
            key={proyecto.id}
            proyecto={proyecto}
            publicacion={proyecto.publicacion ? instagram + proyecto.publicacion : undefined}
            onCerrar={() => dialogo.current?.close()}
          />
        )}
      </dialog>
    </section>
  )
}
