import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Admin from './Admin.jsx'
import AdminLogin from './AdminLogin.jsx'

function Main() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const isAdminPage = window.location.search.includes("admin")

  if (isAdminPage) {
    return isLoggedIn ? (
      <Admin onLogout={() => setIsLoggedIn(false)} />
    ) : (
      <AdminLogin onLogin={() => setIsLoggedIn(true)} />
    )
  }

  return <App />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Main />
  </StrictMode>,
)