import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// git config --global user.name "neeraj yogi fonix"
// git config --global user.email "neeraj.yogi@Fonixtech.io"

