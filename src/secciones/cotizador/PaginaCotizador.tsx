import { useState } from 'react'
import { enlaceCotizador, rutaPagina } from '../../app/navegacion'
import { tiposCotizacion } from '../servicios/datos'
import Cotizador from './Cotizador'
import { leerMedida, type DatosCotizacion } from './cotizacion'
import { modelosPorServicio } from './tarifas'

function datosIniciales(): DatosCotizacion {
  const consulta = new URLSearchParams(window.location.search)
  const servicio = tiposCotizacion.find(({ id }) => id === consulta.get('servicio'))?.id ?? 'galpones'
  const modeloId = modelosPorServicio[servicio]?.find(({ id }) => id === consulta.get('modeloId'))?.id ?? ''
  const forma = consulta.get('forma') === 'l' ? 'l' : 'rectangulo'

  function medida(clave: string) {
    const valor = consulta.get(clave) ?? ''
    return leerMedida(valor) === null ? '' : valor
  }

  return {
    servicio,
    modeloId,
    forma,
    ancho: medida('ancho'),
    largo: medida('largo'),
    altura: servicio === 'galpones' ? medida('altura') : '',
    anchoRecorte: forma === 'l' ? medida('anchoRecorte') : '',
    largoRecorte: forma === 'l' ? medida('largoRecorte') : '',
  }
}

export default function PaginaCotizador() {
  const [datos, setDatos] = useState(datosIniciales)

  return (
    <>
      <Cotizador datos={datos} onCambiar={setDatos} />
      <section className="seccion" aria-labelledby="titulo-medidas">
        <div className="contenedor">
          <h2 id="titulo-medidas">Cómo medir tu idea</h2>
          <div className="pasos">
            <article className="paso">
              <h3>Una planta rectangular</h3>
              <p>Medí el ancho y el largo en metros. Una planta de 10 × 6 m tiene 60 m².</p>
              <a href={enlaceCotizador({ servicio: 'galpones', ancho: '10', largo: '6', altura: '3' })}>Probar el ejemplo de 60 m²</a>
            </article>
            <article className="paso">
              <h3>Una planta en L</h3>
              <p>Medí los lados exteriores y los dos lados del recorte. En una planta de 10 × 8 m con un recorte de 4 × 3 m quedan 68 m².</p>
              <a href={enlaceCotizador({ servicio: 'galpones', forma: 'l', ancho: '10', largo: '8', anchoRecorte: '4', largoRecorte: '3', altura: '3' })}>Probar la planta en L de 68 m²</a>
            </article>
            <article className="paso">
              <h3>Un alero o una ampliación</h3>
              <p>Anotá por separado las superficies que tienen un uso distinto. Eso ayuda a aclarar cuáles deben incluirse en el presupuesto.</p>
              <a href={rutaPagina('preguntas')}>Ver qué pedir en un presupuesto</a>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
