import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import { paginas } from './app/navegacion'
import './estilos/base.css'

const pagina = paginas.find(({ id }) => id === document.body.dataset.pagina)?.id ?? 'inicio'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App pagina={pagina} />
  </StrictMode>,
)
