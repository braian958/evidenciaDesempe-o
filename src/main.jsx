import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ComponenteUno from './pagina'
import {ComponenteTres} from './pagina'
import {ComponenteDos} from './pagina'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComponenteUno />
    <div className="cont-p">
      <ComponenteTres />
      <ComponenteTres />
      <ComponenteTres />
      <ComponenteTres />
    </div>
    <ComponenteDos />
  </StrictMode>,
)
