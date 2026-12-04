import type { TipoCotizacion } from '../servicios/datos'
import type { Precio } from './tarifas'

export type FormaPlanta = 'rectangulo' | 'l'

export type DatosCotizacion = {
  servicio: TipoCotizacion
  modeloId: string
  ancho: string
  largo: string
  altura?: string
  forma?: FormaPlanta
  anchoRecorte?: string
  largoRecorte?: string
}

export type Planta = {
  ancho: number
  largo: number
  superficie: number
  recorte: { ancho: number; largo: number } | null
}

export function leerMedida(texto: string) {
  const valor = texto.trim()
  if (!/^\d+(?:[.,]\d+)?$/.test(valor)) return null

  const medida = Number(valor.replace(',', '.'))
  return Number.isFinite(medida) && medida > 0 ? medida : null
}

export function calcularSuperficie(ancho: number | null, largo: number | null) {
  if (ancho === null || largo === null || ancho <= 0 || largo <= 0) return null

  const superficie = ancho * largo
  return Number.isFinite(superficie) && superficie > 0 ? superficie : null
}

export function calcularPlanta(
  ancho: number | null,
  largo: number | null,
  recorte?: { ancho: number | null; largo: number | null },
): Planta | null {
  const exterior = calcularSuperficie(ancho, largo)
  if (ancho === null || largo === null || exterior === null) return null
  if (!recorte) return { ancho, largo, superficie: exterior, recorte: null }

  const { ancho: anchoRecorte, largo: largoRecorte } = recorte
  if (anchoRecorte === null || largoRecorte === null || anchoRecorte >= ancho || largoRecorte >= largo) return null

  const areaRecorte = calcularSuperficie(anchoRecorte, largoRecorte)
  if (areaRecorte === null || areaRecorte >= exterior) return null

  return { ancho, largo, superficie: exterior - areaRecorte, recorte: { ancho: anchoRecorte, largo: largoRecorte } }
}

export function calcularPrecio(precio: Precio | null, cantidad: number | null) {
  if (precio === null || cantidad === null) return null

  const desde = (typeof precio === 'number' ? precio : precio.desde) * cantidad
  const hasta = (typeof precio === 'number' ? precio : precio.hasta) * cantidad

  return Number.isFinite(desde) && Number.isFinite(hasta) && desde > 0 && hasta >= desde
    ? { desde, hasta }
    : null
}
