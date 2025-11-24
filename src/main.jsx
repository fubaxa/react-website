import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import Home from './Home.jsx'
import Header from './header.jsx'
import About from './about.jsx'
import Contact from './contact.jsx'



createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Header />
    </StrictMode>
)
