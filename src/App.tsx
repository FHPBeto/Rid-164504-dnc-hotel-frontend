import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import HoteisPage from './pages/HoteisPage'
import ReservasPage from './pages/ReservasPage'
import ReservarPage from './pages/ReservarPage'
import CadastroPage from './pages/CadastroPage'


function RotaPrivada({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" />
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/hoteis" element={<RotaPrivada><HoteisPage /></RotaPrivada>} />
        <Route path="/reservar/:id" element={<RotaPrivada><ReservarPage /></RotaPrivada>} />
        <Route path="/reservas" element={<RotaPrivada><ReservasPage /></RotaPrivada>} />
        <Route path="*" element={<Navigate to="/login" />} />
        <Route path="/cadastro" element={<CadastroPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
