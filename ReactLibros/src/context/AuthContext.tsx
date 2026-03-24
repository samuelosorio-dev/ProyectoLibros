import { createContext, useState, useEffect, type ReactNode } from 'react'
import clienteAPI from '../api/clienteAxios'

interface AuthContextType {
  token: string | null
  email: string | null
  isAuthenticated: boolean
  login: (token: string, email: string) => void
  logout: () => void
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [email, setEmail] = useState<string | null>(localStorage.getItem('email'))

  useEffect(() => {
    if (token) {
      clienteAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete clienteAPI.defaults.headers.common['Authorization']
    }
  }, [token])

  const login = (newToken: string, newEmail: string) => {
    localStorage.setItem('token', newToken)
    localStorage.setItem('email', newEmail)
    setToken(newToken)
    setEmail(newEmail)
    clienteAPI.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('email')
    setToken(null)
    setEmail(null)
    delete clienteAPI.defaults.headers.common['Authorization']
  }

  return (
    <AuthContext.Provider value={{
      token,
      email,
      isAuthenticated: !!token,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}