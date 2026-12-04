export const servicios = [
  {
    id: 'galpones',
    nombre: 'Galpones',
    descripcion: 'Depósito, taller o espacio de trabajo. El uso ayuda a definir la altura, el acceso y si conviene prever un alero.',
    datos: 'Ancho, largo, altura útil y tamaño de lo más grande que deba entrar por el portón.',
  },
  {
    id: 'contenedores',
    nombre: 'Casas con contenedores',
    descripcion: 'Viviendas y módulos cuyo diseño parte de uno o más contenedores marítimos.',
    datos: 'Cantidad de ambientes, ubicación del terreno y fotos del recorrido desde la calle hasta el lugar de instalación.',
  },
  {
    id: 'steel-framing',
    nombre: 'Steel framing',
    descripcion: 'Viviendas con estructura liviana de acero. La distribución, la aislación y las terminaciones se definen para cada proyecto.',
    datos: 'Superficie aproximada, cantidad de ambientes y cualquier plano, croquis o referencia que ya tengas.',
  },
  {
    id: 'construccion',
    nombre: 'Construcción general',
    descripcion: 'Obras, ampliaciones y terminaciones en espacios nuevos o existentes.',
    datos: 'Fotos del estado actual y una lista de lo que querés cambiar, conservar o resolver.',
  },
] as const

export type ServicioId = (typeof servicios)[number]['id']

export const tiposCotizacion = [
  { id: 'galpones', nombre: 'Galpones de chapa' },
  ...servicios.filter(({ id }) => id !== 'galpones'),
  { id: 'casas-hierro-chapa', nombre: 'Casas de hierro y chapa' },
  { id: 'modulos-hierro', nombre: 'Módulos de hierro' },
] as const

export type TipoCotizacion = (typeof tiposCotizacion)[number]['id']

export const serviciosComplementarios = [
  { nombre: 'Aire acondicionado', datos: 'Indicá qué ambientes necesitás climatizar y sus medidas aproximadas.' },
  { nombre: 'Electricidad', datos: 'Marcá dónde precisás tomas, iluminación y puntos para equipos.' },
  { nombre: 'Sanitaria', datos: 'Identificá baños, cocina y otros puntos de agua y desagüe.' },
  { nombre: 'Jardinería', datos: 'Delimitá qué zona querés acondicionar y cómo pensás usarla.' },
  { nombre: 'Pintura', datos: 'Indicá si es interior o exterior y mostrá el estado de las superficies.' },
]
