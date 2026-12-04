import type { TipoCotizacion } from '../servicios/datos'

export type Precio = number | { desde: number; hasta: number }

type Tarifa = {
  precio: Precio
  desde?: true
}

export const moneda = 'USD'

const tarifasPorM2: Partial<Record<TipoCotizacion, Tarifa>> = {
  contenedores: { precio: 550, desde: true },
  'casas-hierro-chapa': { precio: 550, desde: true },
  'modulos-hierro': { precio: 600, desde: true },
}

const galponHastaTresMetros: Tarifa = { precio: 100, desde: true }
const galponDeSeisMetros: Tarifa = { precio: 150 }

export function obtenerTarifa(servicio: TipoCotizacion, altura: number | null) {
  if (servicio !== 'galpones') return tarifasPorM2[servicio]
  if (altura !== null && altura > 0 && altura <= 3) return galponHastaTresMetros
  if (altura === 6) return galponDeSeisMetros
  return undefined
}

type Modelo = {
  id: string
  nombre: string
  superficieM2: number
  precio: Precio | null
}

export const modelosPorServicio: Partial<Record<TipoCotizacion, readonly Modelo[]>> = {
  contenedores: [
    { id: 'cabana', nombre: 'Modelo Cabaña (48 m²)', superficieM2: 48, precio: null },
  ],
}
