import { createPortal } from 'react-dom'
import Icono from './Icono'

// Completá el número internacional con código de país, solo con dígitos.
const numeroWhatsApp = ''

export default function WhatsAppFlotante({ instagram }: { instagram: string }) {
  const numero = numeroWhatsApp.trim()
  const enlace = /^[1-9]\d*$/.test(numero) ? 'https://wa.me/' + numero : null

  return createPortal(
    <div className="whatsapp-flotante">
      {enlace ? (
        <a className="boton whatsapp-boton" href={enlace}>
          <Icono nombre="whatsapp" />
          WhatsApp
        </a>
      ) : (
        <details
          onKeyDown={(event) => {
            const panel = event.currentTarget

            if (event.key === 'Escape' && panel.open) {
              panel.open = false
              panel.querySelector('summary')?.focus()
            }
          }}
        >
          <summary className="boton whatsapp-boton"><Icono nombre="whatsapp" />WhatsApp</summary>
          <div className="whatsapp-panel">
            <p>WhatsApp estará disponible próximamente.</p>
            <a className="enlace-con-icono" href={instagram}><Icono nombre="instagram" />Ver perfil de Instagram</a>
          </div>
        </details>
      )}
    </div>,
    document.body,
  )
}
