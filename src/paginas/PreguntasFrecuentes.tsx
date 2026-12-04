import { useState } from 'react'
import Icono from '../componentes/Icono'
import { rutaPagina } from '../app/navegacion'

const preguntas = [
  {
    titulo: '¿Qué datos conviene reunir antes de pedir un presupuesto?',
    respuesta: 'Anotá la localidad, el uso del espacio y las medidas aproximadas. Sumá fotos del terreno o de la obra existente y una lista de qué te gustaría incluir. Un croquis sencillo sirve para conversar sobre la distribución.',
  },
  {
    titulo: '¿Qué pasa si el terreno tiene pendiente o se junta agua?',
    respuesta: 'Marcá en fotos dónde cambia el nivel, hacia dónde escurre el agua y qué zonas se encharcan. Pedí que se revisen las condiciones del terreno antes de definir la base y la ubicación de la construcción.',
  },
  {
    titulo: '¿Cómo sé si puede entrar el camión con un módulo?',
    respuesta: 'Revisá el recorrido completo desde la calle hasta el lugar de instalación. Medí el portón y registrá giros, árboles o cables visibles en fotos. Compartí esa información para que se pueda evaluar el acceso y la descarga.',
  },
  {
    titulo: '¿Cuándo conviene una casa con contenedores o en steel framing?',
    respuesta: 'Partí de la distribución que querés y de las condiciones del terreno. Un diseño con contenedores aprovecha las dimensiones de los módulos. El steel framing permite plantear la estructura a partir de una distribución propia. Compará cómo se resuelven las aberturas, la aislación y las terminaciones en cada opción.',
  },
  {
    titulo: '¿Cómo defino el tamaño del portón y la altura de un galpón?',
    respuesta: 'Pensá qué vehículo, maquinaria o mercadería va a entrar. Anotá su ancho, su altura y el espacio necesario para maniobrar. Indicá también si necesitás almacenar en altura o circular bajo un alero.',
  },
  {
    titulo: '¿Qué debería incluir el presupuesto?',
    respuesta: 'Pedí que se detallen la estructura, la base, el traslado, la instalación y las terminaciones según corresponda. Revisá qué queda a cargo de cada parte, qué hitos definen los pagos y cómo se presupuestan los cambios de alcance.',
  },
  {
    titulo: '¿El resultado del cotizador es un precio final?',
    respuesta: 'La superficie calculada sirve como referencia inicial. El precio de una obra también depende del sistema, las terminaciones, el acceso y de qué tareas se incluyan. El cotizador muestra el importe orientativo cuando hay una tarifa disponible para el rubro. Para pedir un presupuesto, guardá el resumen y sumá la localidad, fotos y una lista de las tareas que querés incluir.',
  },
  {
    titulo: '¿Puedo sumar electricidad, sanitaria, aire acondicionado o pintura?',
    respuesta: 'Estos rubros se pueden plantear como parte del alcance. Indicá qué instalaciones ya existen y cuáles hay que prever. Marcar los puntos de agua, tomas e iluminación desde el comienzo ayuda a coordinar las tareas.',
  },
  {
    titulo: '¿En qué localidades puedo consultar?',
    respuesta: 'Indicá la localidad de tu proyecto y el tipo de obra para consultar la cobertura y las condiciones de traslado o trabajo en sitio.',
  },
]

const soluciones = [
  { titulo: 'El acceso es angosto', texto: 'Fotografiá el portón y el recorrido, y anotá el ancho de los puntos más estrechos. Esa información ayuda a definir si conviene llevar un módulo armado o resolver el trabajo en sitio.' },
  { titulo: 'La obra cambia mientras se planifica', texto: 'Separá lo imprescindible de lo que se puede agregar más adelante. Así podés ajustar el alcance sin perder de vista lo que necesitás desde el primer día.' },
  { titulo: 'Los presupuestos parecen incomparables', texto: 'Armá una lista común de rubros y revisá cada presupuesto contra ella. Separá materiales, mano de obra, traslado e instalaciones para entender qué incluye cada propuesta.' },
]

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')
}

export default function PreguntasFrecuentes() {
  const [busqueda, setBusqueda] = useState('')
  const terminos = normalizar(busqueda).trim().split(/\s+/).filter(Boolean)
  const visibles = preguntas.filter(({ titulo, respuesta }) => {
    const contenido = normalizar(titulo + ' ' + respuesta)
    return terminos.every((termino) => contenido.includes(termino))
  })

  return (
    <section className="seccion preguntas" aria-labelledby="titulo-preguntas">
      <div className="contenedor">
        <div className="introduccion-pagina">
          <h1 className="titulo-pagina" id="titulo-preguntas">Preguntas frecuentes</h1>
          <p>Encontrá respuestas sobre el terreno, las medidas, los sistemas de construcción y el presupuesto.</p>
        </div>
        <div className="preguntas-layout">
          <div>
            <label className="campo preguntas-busqueda" htmlFor="buscar-preguntas">
              Buscar una pregunta
              <input
                id="buscar-preguntas"
                type="search"
                placeholder="Ej. medidas, acceso o presupuesto"
                value={busqueda}
                onChange={(event) => setBusqueda(event.currentTarget.value)}
              />
            </label>
            {terminos.length > 0 && (
              <p role="status" className="preguntas-estado">
                {visibles.length === 1 ? '1 respuesta encontrada' : visibles.length + ' respuestas encontradas'}
              </p>
            )}
            <div className="preguntas-lista">
              {visibles.map(({ titulo, respuesta }) => (
                <details key={titulo}>
                  <summary>{titulo}</summary>
                  <p>{respuesta}</p>
                </details>
              ))}
              {visibles.length === 0 && <p>Probá con palabras como «terreno», «medidas» o «galpón».</p>}
            </div>
          </div>

          <aside className="soluciones" aria-labelledby="titulo-soluciones">
            <h2 id="titulo-soluciones"><Icono nombre="ayuda" />Problemas comunes</h2>
            {soluciones.map(({ titulo, texto }) => (
              <article key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </article>
            ))}
            <a className="boton boton-primario" href={rutaPagina('cotizador')}>Calcular superficie</a>
          </aside>
        </div>
      </div>
    </section>
  )
}
