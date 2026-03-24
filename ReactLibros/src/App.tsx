import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./componentes/ProtectedRoute"
import LoginPage from "./paginas/LoginPage"
import RegisterPage from "./paginas/RegisterPage"
import LibrosPage from "./paginas/LibrosPage"

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />
      <Route path="/libros" element={
        <ProtectedRoute>
          <LibrosPage />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App