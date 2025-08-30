
import { createRoot } from 'react-dom/client'
import './index.css'

import Routers from './Routers'

import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
 <BrowserRouter>
  <Routers/>
 </BrowserRouter>
  
)
