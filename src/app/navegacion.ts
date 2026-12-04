import type { DatosCotizacion } from '../secciones/cotizador/cotizacion'

export const paginas = [
  { id: 'inicio', nombre: 'Inicio', ruta: '' },
  { id: 'servicios', nombre: 'Servicios', ruta: 'servicios/' },
  { id: 'trabajos', nombre: 'Trabajos', ruta: 'trabajos/' },
  { id: 'cotizador', nombre: 'Cotizador', ruta: 'cotizador/' },
  { id: 'preguntas', nombre: 'Preguntas frecuentes', ruta: 'preguntas-frecuentes/' },
] as const

export type PaginaId = (typeof paginas)[number]['id']

export function rutaPagina(id: PaginaId) {
  return import.meta.env.BASE_URL + (paginas.find((pagina) => pagina.id === id)?.ruta ?? '')
}

export function enlaceCotizador(datos: Partial<DatosCotizacion> = {}) {
  const parametros = new URLSearchParams()

  for (const [clave, valor] of Object.entries(datos)) {
    if (valor) parametros.set(clave, valor)
  }

  return rutaPagina('cotizador') + (parametros.size > 0 ? '?' + parametros.toString() : '')
}
