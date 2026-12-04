const dibujos = {
  whatsapp: (
    <>
      <path d="M20.9 11.8a8.9 8.9 0 0 1-13.2 7.8L3 21l1.4-4.5a8.9 8.9 0 1 1 16.5-4.7Z" />
      <path d="M9.1 7.9c-.4-.2-1.1.3-1.2.9-.4 2 2.3 5.3 4.8 6.7 1.4.8 2.9.8 3.6-.4.2-.3.2-.6-.1-.8l-2-1.1c-.3-.2-.6-.1-.8.2l-.6.7a9.5 9.5 0 0 1-2.9-2.8l.6-.6c.3-.3.3-.6.1-.9l-1-1.6c-.1-.2-.3-.3-.5-.3Z" strokeWidth="1.4" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  galpon: <path d="M3 20V8l9-5 9 5v12H3Zm4 0v-9h10v9M7 14h10M7 17h10" />,
  contenedor: <path d="M3 6h18v13H3zM7 9v7m3-7v7m4-7v7m3-7v7" />,
  estructura: <path d="m3 11 9-7 9 7M5 10v10h14V10M5 20l7-10 7 10M9 6.4l6 4.6" />,
  herramientas: <path d="m13 11-7.5 8a1.9 1.9 0 0 1-2.7-2.7l8-7.5M10 5l2-2 5 1 4 4-2 2-2-2-2 2 2 2-2 2-5-5a2.8 2.8 0 0 1 0-4Z" />,
  regla: <path d="m3 15 12-12 6 6L9 21l-6-6Zm5-5 2 2m1-5 2 2m1-5 2 2M5 13l2 2" />,
  foto: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8" cy="9" r="1.2" />
      <path d="m3 17 5-4 3 2 4-5 6 6" />
    </>
  ),
  ayuda: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.7.3-.9.8-.9 1.7m0 3h.01" />
    </>
  ),
}

export type NombreIcono = keyof typeof dibujos

export default function Icono({ nombre }: { nombre: NombreIcono }) {
  return (
    <svg
      className="icono"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {dibujos[nombre]}
    </svg>
  )
}
