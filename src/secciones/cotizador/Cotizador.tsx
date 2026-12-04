import { useRef, useState } from 'react'
import { rutaPagina } from '../../app/navegacion'
import { tiposCotizacion } from '../servicios/datos'
import { calcularPlanta, calcularPrecio, leerMedida, type DatosCotizacion } from './cotizacion'
import CroquisPlanta from './CroquisPlanta'
import { moneda, modelosPorServicio, obtenerTarifa } from './tarifas'
import './Cotizador.css'

const ejemplos: { nombre: string; datos: DatosCotizacion }[] = [
  {
    nombre: 'Rectángulo de 60 m²',
    datos: { servicio: 'galpones', modeloId: '', forma: 'rectangulo', ancho: '10', largo: '6', altura: '3' },
  },
  {
    nombre: 'Planta en L de 68 m²',
    datos: { servicio: 'galpones', modeloId: '', forma: 'l', ancho: '10', largo: '8', anchoRecorte: '4', largoRecorte: '3', altura: '3' },
  },
]

const decimal = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 2 })
const monedaLocal = new Intl.NumberFormat('es-UY', {
  style: 'currency',
  currency: moneda,
  currencyDisplay: 'code',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

type CampoMedidaProps = {
  id: string
  etiqueta: string
  valor: string
  ejemplo: string
  onCambiar: (valor: string) => void
  ayuda?: string
  error?: string
}

function CampoMedida({ id, etiqueta, valor, ejemplo, onCambiar, ayuda, error }: CampoMedidaProps) {
  const mensaje = valor.trim() !== '' && leerMedida(valor) === null
    ? 'Ingresá un número mayor a cero.'
    : error

  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        placeholder={ejemplo}
        value={valor}
        onChange={(event) => onCambiar(event.currentTarget.value)}
        aria-invalid={Boolean(mensaje)}
        aria-describedby={mensaje || ayuda ? id + '-detalle' : undefined}
      />
      {mensaje ? <small id={id + '-detalle'}>{mensaje}</small> : ayuda && (
        <span className="campo-ayuda" id={id + '-detalle'}>{ayuda}</span>
      )}
    </div>
  )
}

type CotizadorProps = {
  datos: DatosCotizacion
  onCambiar: (datos: DatosCotizacion) => void
}

export default function Cotizador({ datos, onCambiar }: CotizadorProps) {
  const { servicio, modeloId, ancho, largo, altura = '', forma = 'rectangulo', anchoRecorte = '', largoRecorte = '' } = datos
  const tipoDeObra = useRef<HTMLSelectElement>(null)
  const [copia, setCopia] = useState<{ texto: string; exitosa: boolean } | null>(null)

  const modelos = modelosPorServicio[servicio] ?? []
  const modelo = modelos.find(({ id }) => id === modeloId)
  const esL = forma === 'l'
  const anchoMedido = leerMedida(ancho)
  const largoMedido = leerMedida(largo)
  const recorteAncho = leerMedida(anchoRecorte)
  const recorteLargo = leerMedida(largoRecorte)
  const planta = calcularPlanta(anchoMedido, largoMedido, esL ? { ancho: recorteAncho, largo: recorteLargo } : undefined)
  const superficie = modelo?.superficieM2 ?? planta?.superficie ?? null
  const alturaMedida = leerMedida(altura)
  const tarifa = obtenerTarifa(servicio, alturaMedida)
  const precioModelo = modelo?.precio ?? null
  const precio = precioModelo ?? tarifa?.precio ?? null
  const desde = precioModelo === null && tarifa?.desde
  const estimado = calcularPrecio(precio, precioModelo === null ? superficie : 1)

  let mensajePrecio = 'Completá las medidas para calcularlo.'
  if (precio === null) {
    mensajePrecio = 'Tarifa por confirmar.'
    if (servicio === 'galpones') {
      mensajePrecio = alturaMedida === null ? 'Ingresá la altura para calcular el precio.' : 'Tarifa por confirmar para esa altura.'
    }
  }

  const importes = estimado
    ? (desde ? 'Desde ' : '') + monedaLocal.format(estimado.desde) + (
      estimado.hasta === estimado.desde ? '' : ' – ' + monedaLocal.format(estimado.hasta)
    )
    : ''
  const area = superficie === null ? '—' : superficie < 0.01 ? '< 0,01' : decimal.format(superficie)
  const dimensiones = anchoMedido !== null && largoMedido !== null
    ? decimal.format(anchoMedido) + ' m × ' + decimal.format(largoMedido) + ' m'
    : ''
  const dimensionesRecorte = planta?.recorte
    ? decimal.format(planta.recorte.ancho) + ' m × ' + decimal.format(planta.recorte.largo) + ' m'
    : ''
  const instruccion = esL ? 'Completá las medidas exteriores y las del recorte.' : 'Ingresá el ancho y el largo de la obra.'
  const tipo = tiposCotizacion.find(({ id }) => id === servicio)?.nombre
  const resumen = superficie === null ? '' : [
    'Consulta de obra · Pando Containers',
    'Tipo de obra: ' + tipo,
    modelo ? 'Modelo: ' + modelo.nombre : (esL ? 'Planta en L, exterior: ' : 'Planta rectangular: ') + dimensiones,
    !modelo && dimensionesRecorte ? 'Recorte: ' + dimensionesRecorte : '',
    servicio === 'galpones' && alturaMedida !== null ? 'Altura: ' + decimal.format(alturaMedida) + ' m' : '',
    'Superficie: ' + area + ' m²',
    'Precio orientativo: ' + (importes || mensajePrecio),
  ].filter(Boolean).join('\n')

  return (
    <section className="seccion cotizador" id="cotizador" tabIndex={-1} aria-labelledby="titulo-cotizador">
      <div className="contenedor cotizador-layout" data-entrada>
        <div className="cotizador-texto">
          <h1 className="titulo-pagina" id="titulo-cotizador">Configurá tu obra</h1>
          <p>Elegí el tipo de obra y la forma de la planta. El cotizador dibuja el croquis, calcula la superficie y muestra el precio cuando hay una tarifa disponible.</p>

          <div className="cotizador-ejemplos" role="group" aria-labelledby="titulo-ejemplos">
            <p id="titulo-ejemplos">Probá con un ejemplo de galpón</p>
            {ejemplos.map(({ nombre, datos: ejemplo }) => (
              <button className="boton boton-secundario" key={nombre} type="button" onClick={() => {
                onCambiar(ejemplo)
                tipoDeObra.current?.focus()
              }}>
                {nombre}
              </button>
            ))}
          </div>

          <fieldset className="cotizador-campos">
            <legend className="solo-lectores">Datos de la construcción</legend>
            <label className="campo" htmlFor="tipo-obra">
              Tipo de obra
              <select id="tipo-obra" ref={tipoDeObra} value={servicio} onChange={(event) => {
                const opcion = tiposCotizacion.find(({ id }) => id === event.currentTarget.value)
                if (opcion) onCambiar({ ...datos, servicio: opcion.id, modeloId: '', altura: '' })
              }}>
                {tiposCotizacion.map(({ id, nombre }) => <option value={id} key={id}>{nombre}</option>)}
              </select>
            </label>

            {modelos.length > 0 && (
              <label className="campo" htmlFor="modelo-obra">
                Modelo
                <select id="modelo-obra" value={modeloId} onChange={(event) => onCambiar({ ...datos, modeloId: event.currentTarget.value })}>
                  <option value="">A medida</option>
                  {modelos.map(({ id, nombre }) => <option value={id} key={id}>{nombre}</option>)}
                </select>
              </label>
            )}

            {!modelo && (
              <>
                <fieldset className="forma-opciones">
                  <legend>Forma de la planta</legend>
                  <div className="medidas">
                    <label>
                      <input className="solo-lectores" type="radio" name="forma-planta" value="rectangulo" checked={!esL} onChange={() => onCambiar({ ...datos, forma: 'rectangulo' })} />
                      <span><i className="forma-icono" aria-hidden="true" />Rectangular</span>
                    </label>
                    <label>
                      <input className="solo-lectores" type="radio" name="forma-planta" value="l" checked={esL} onChange={() => onCambiar({ ...datos, forma: 'l' })} />
                      <span><i className="forma-icono forma-icono-l" aria-hidden="true" />En L</span>
                    </label>
                  </div>
                </fieldset>

                <div className="medidas">
                  <CampoMedida id="ancho-obra" etiqueta={esL ? 'Ancho exterior (m)' : 'Ancho (m)'} valor={ancho} ejemplo="Ej. 10" onCambiar={(valor) => onCambiar({ ...datos, ancho: valor })} />
                  <CampoMedida id="largo-obra" etiqueta={esL ? 'Largo exterior (m)' : 'Largo (m)'} valor={largo} ejemplo="Ej. 8" onCambiar={(valor) => onCambiar({ ...datos, largo: valor })} />
                </div>

                {esL && (
                  <fieldset className="recorte-campos">
                    <legend>Recorte de la esquina</legend>
                    <p>Ingresá el ancho y el largo de la parte que se descuenta.</p>
                    <div className="medidas">
                      <CampoMedida id="ancho-recorte" etiqueta="Ancho del recorte (m)" valor={anchoRecorte} ejemplo="Ej. 4" onCambiar={(valor) => onCambiar({ ...datos, anchoRecorte: valor })} error={anchoMedido !== null && recorteAncho !== null && recorteAncho >= anchoMedido ? 'Debe ser menor que el ancho exterior.' : undefined} />
                      <CampoMedida id="largo-recorte" etiqueta="Largo del recorte (m)" valor={largoRecorte} ejemplo="Ej. 3" onCambiar={(valor) => onCambiar({ ...datos, largoRecorte: valor })} error={largoMedido !== null && recorteLargo !== null && recorteLargo >= largoMedido ? 'Debe ser menor que el largo exterior.' : undefined} />
                    </div>
                  </fieldset>
                )}
              </>
            )}
            {servicio === 'galpones' && (
              <CampoMedida id="altura-obra" etiqueta="Altura del galpón (m)" valor={altura} ejemplo="Ej. 3" ayuda="Hay tarifas para galpones de hasta 3 m y para galpones de 6 m." onCambiar={(valor) => onCambiar({ ...datos, altura: valor })} />
            )}
          </fieldset>

          {(modelo || ancho || largo || altura || anchoRecorte || largoRecorte) && (
            <button className="boton cotizador-limpiar" type="button" onClick={() => {
              onCambiar({ ...datos, modeloId: '', ancho: '', largo: '', altura: '', anchoRecorte: '', largoRecorte: '' })
              tipoDeObra.current?.focus()
            }}>
              Reiniciar medidas
            </button>
          )}
        </div>

        <div className="cotizador-resumen">
          <section className="cotizador-croquis" aria-labelledby="titulo-croquis-cotizador">
            <h2 id="titulo-croquis-cotizador">Vista de la planta</h2>
            <CroquisPlanta planta={modelo ? null : planta} mensaje={modelo ? 'Este modelo tiene su superficie definida.' : instruccion} />
            {modelo?.id === 'cabana' && (
              <p><a href={rutaPagina('trabajos') + '?proyecto=cabana'}>Ver fotos del Modelo Cabaña</a></p>
            )}
            {!modelo && planta && (
              <p>{dimensionesRecorte ? 'Recorte de ' + dimensionesRecorte + ' descontado de la superficie exterior.' : 'Croquis rectangular de referencia.'}</p>
            )}
          </section>

          <div className="cotizador-resultado" data-calculado={superficie !== null} aria-live="polite" aria-atomic="true">
            <p className="resultado-titulo">Superficie estimada</p>
            <p className="resultado-superficie">{area}<span> m²</span></p>
            <p className="resultado-medidas">{modelo?.nombre ?? (planta ? (esL ? 'Planta en L de ' : '') + dimensiones : instruccion)}</p>
            <div className="resultado-precio">
              <p>Precio orientativo</p>
              {precioModelo === null && typeof tarifa?.precio === 'number' && (
                <span>{desde && 'Desde '}{monedaLocal.format(tarifa.precio)} por m²</span>
              )}
              {importes ? (
                <>
                  <strong>{importes}</strong>
                  <span>{precioModelo === null ? 'Calculado sobre la superficie y la tarifa por m².' : 'Importe orientativo del modelo seleccionado.'}</span>
                </>
              ) : <span>{mensajePrecio}</span>}
            </div>
          </div>

          {resumen && (
            <div className="cotizador-copiar">
              <p>Guardá las medidas para pedir un presupuesto. Consultá si incluye la base, el traslado, las instalaciones y las terminaciones.</p>
              <button className="boton boton-secundario" type="button" onClick={async () => {
                try {
                  await navigator.clipboard.writeText(resumen)
                  setCopia({ texto: resumen, exitosa: true })
                } catch {
                  setCopia({ texto: resumen, exitosa: false })
                }
              }}>
                Copiar medidas y estimación
              </button>
              {copia?.texto === resumen && (copia.exitosa ? <p role="status">Resumen copiado.</p> : (
                <>
                  <p role="status">Seleccioná el resumen para copiarlo.</p>
                  <textarea aria-label="Resumen para copiar" readOnly rows={7} value={resumen} onFocus={(event) => event.currentTarget.select()} />
                </>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
