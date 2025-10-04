import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx";

const fruits = ["apple","banana","orange"]

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App items ={fruits}/>
  </StrictMode>,
)
