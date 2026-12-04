import type { Planta } from './cotizacion'

const decimal = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 2 })

export default function CroquisPlanta({ planta, mensaje }: { planta: Planta | null; mensaje: string }) {
  if (!planta) return <div className="croquis-lienzo croquis-vacio"><p>{mensaje}</p></div>

  const { ancho, largo, recorte } = planta
  const escala = Math.min(365 / ancho, 172 / largo)
  const anchoVista = ancho * escala
  const largoVista = largo * escala
  const x = (480 - anchoVista) / 2
  const y = (258 - largoVista) / 2
  const horizontal = decimal.format(ancho) + ' m'
  const vertical = decimal.format(largo) + ' m'
  const etiqueta = 'Planta de ' + horizontal + ' de ancho por ' + vertical + ' de largo' + (
    recorte ? ', con un recorte de ' + decimal.format(recorte.ancho) + ' m por ' + decimal.format(recorte.largo) + ' m' : ''
  )
  const esquinaX = x + anchoVista - (recorte?.ancho ?? 0) * escala
  const esquinaY = y + (recorte?.largo ?? 0) * escala

  return (
    <div className="croquis-lienzo">
      <svg viewBox="0 0 480 258" role="img" aria-label={etiqueta} data-forma={recorte ? 'l' : 'rectangulo'}>
        {recorte ? (
          <>
            <rect className="croquis-limite" x={x} y={y} width={anchoVista} height={largoVista} />
            <path className="croquis-planta" d={'M ' + x + ' ' + y + ' H ' + esquinaX + ' V ' + esquinaY + ' H ' + (x + anchoVista) + ' V ' + (y + largoVista) + ' H ' + x + ' Z'} />
          </>
        ) : (
          <rect className="croquis-planta" x={x} y={y} width={anchoVista} height={largoVista} />
        )}
        <text className="croquis-cota" x={240} y={y - 13} textAnchor="middle">{horizontal}</text>
        <text className="croquis-cota" transform={'translate(' + (x - 15) + ' 129) rotate(-90)'} textAnchor="middle">{vertical}</text>
      </svg>
    </div>
  )
}
