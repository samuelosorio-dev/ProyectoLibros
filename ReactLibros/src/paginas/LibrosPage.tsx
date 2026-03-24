import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

import axios from 'axios'
import { createLibro, deleteLibro, getLibros, updateLibro } from '../api/librosApi'
import { crearPrestamo, crearReserva, getMisPrestamos, devolverLibro, cancelarReserva } from '../api/prestamoApi'
import LibroModal from '../componentes/LibroModal'
import type { Libro, LibroCrearDto, LibroActualizarDto } from '../types/interfaces'

const LibrosPage = () => {
  const { email, logout } = useAuth()
  const navigate = useNavigate()

  const [libros, setLibros] = useState<Libro[]>([])
  const [pagina, setPagina] = useState(1)
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [total, setTotal] = useState(0)
  const [filtro, setFiltro] = useState('')
  const [orden, setOrden] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [libroEditar, setLibroEditar] = useState<Libro | null>(null)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [misPrestamos, setMisPrestamos] = useState<any[]>([])
  const [verPrestamos, setVerPrestamos] = useState(false)

  const cargarLibros = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getLibros(pagina, 5, filtro || undefined, orden || undefined)
      setLibros(res.data)
      setTotalPaginas(res.totalPaginas)
      setTotal(res.total)
    } catch {
      setError('Error al cargar libros')
    } finally {
      setLoading(false)
    }
  }, [pagina, filtro, orden])

  useEffect(() => {
    cargarLibros()
  }, [cargarLibros])

  const handleSort = (campo: string) => {
    if (orden === campo) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setOrden(campo)
      setSortDir('asc')
    }
    setPagina(1)
  }

  const handleSave = async (dto: LibroCrearDto | LibroActualizarDto) => {
    if (libroEditar) {
      await updateLibro(libroEditar.id, dto as LibroActualizarDto)
    } else {
      await createLibro(dto as LibroCrearDto)
    }
    cargarLibros()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este libro?')) return
    try {
      await deleteLibro(id)
      cargarLibros()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        alert(err.response?.data?.error || 'Error al eliminar')
      }
    }
  }

  const handlePrestar = async (libroId: string) => {
    try {
      await crearPrestamo(libroId)
      cargarLibros()
    } catch (err) {
      if (axios.isAxiosError(err)) alert(err.response?.data?.error || 'Error')
    }
  }

  const handleReservar = async (libroId: string) => {
    try {
      await crearReserva(libroId)
      cargarLibros()
    } catch (err) {
      if (axios.isAxiosError(err)) alert(err.response?.data?.error || 'Error')
    }
  }

  const handleDevolver = async (libroId: string) => {
    try {
      const prestamos = await getMisPrestamos()
      const prestamo = prestamos.find(p =>
        p.libroId === libroId && p.estado === 'activo' && p.tipo === 'prestamo'
      )
      if (!prestamo) return alert('No se encontró el préstamo activo')
      await devolverLibro(prestamo.id)
      cargarLibros()
    } catch (err) {
      if (axios.isAxiosError(err)) alert(err.response?.data?.error || 'Error')
    }
  }

  const handleCancelarReserva = async (libroId: string) => {
    try {
      const prestamos = await getMisPrestamos()
      const reserva = prestamos.find(p =>
        p.libroId === libroId && p.estado === 'activo' && p.tipo === 'reserva'
      )
      if (!reserva) return alert('No se encontró la reserva activa')
      await cancelarReserva(reserva.id)
      cargarLibros()
    } catch (err) {
      if (axios.isAxiosError(err)) alert(err.response?.data?.error || 'Error')
    }
  }

  const handleVerPrestamos = async () => {
    try {
      const data = await getMisPrestamos()
      setMisPrestamos(data)
      setVerPrestamos(true)
    } catch {
      alert('Error al cargar préstamos')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const estadoBadge = (estado: string) => {
    const clases: Record<string, string> = {
      disponible: 'bg-green-50 text-green-700 border border-green-200',
      prestado: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
      reservado: 'bg-blue-50 text-blue-700 border border-blue-200'
    }
    return `text-xs px-2 py-1 rounded-md font-medium ${clases[estado] || ''}`
  }

  const sortIcon = (campo: string) => {
    if (orden !== campo) return ' ↕'
    return sortDir === 'asc' ? ' ↑' : ' ↓'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 h-13 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-900">Gestión de Libros</span>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-md">{email}</span>
          <button
            onClick={handleVerPrestamos}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Mis préstamos
          </button>
          <button
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-3 mb-6 sm:grid-cols-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 mb-1">Total libros</p>
            <p className="text-2xl font-medium">{total}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 mb-1">Disponibles</p>
            <p className="text-2xl font-medium text-green-600">
              {libros.filter(l => l.estado === 'disponible').length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 mb-1">Prestados</p>
            <p className="text-2xl font-medium text-yellow-600">
              {libros.filter(l => l.estado === 'prestado').length}
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500 mb-1">Reservados</p>
            <p className="text-2xl font-medium text-blue-600">
              {libros.filter(l => l.estado === 'reservado').length}
            </p>
          </div>
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          <input
            type="text"
            placeholder="Buscar por título o autor..."
            value={filtro}
            onChange={e => { setFiltro(e.target.value); setPagina(1) }}
            className="flex-1 min-w-48 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
          />
          <button
            onClick={() => { setLibroEditar(null); setModalOpen(true) }}
            className="text-sm px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-700 transition-colors"
          >
            + Nuevo libro
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th
                  className="text-left px-4 py-3 text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                  onClick={() => handleSort('titulo')}
                >
                  Título{sortIcon('titulo')}
                </th>
                <th
                  className="text-left px-4 py-3 text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                  onClick={() => handleSort('autor')}
                >
                  Autor{sortIcon('autor')}
                </th>
                <th
                  className="text-left px-4 py-3 text-xs font-medium text-gray-500 cursor-pointer hover:text-gray-900"
                  onClick={() => handleSort('publicadoEn')}
                >
                  Año{sortIcon('publicadoEn')}
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Estado</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-sm text-gray-400">
                    Cargando...
                  </td>
                </tr>
              ) : libros.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-sm text-gray-400">
                    No hay libros
                  </td>
                </tr>
              ) : libros.map((libro, i) => (
                <tr key={libro.id} className={`border-b border-gray-100 hover:bg-gray-50 ${i === libros.length - 1 ? 'border-b-0' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-900">{libro.titulo}</td>
                  <td className="px-4 py-3 text-gray-500">{libro.autor}</td>
                  <td className="px-4 py-3 text-gray-500">{libro.publicadoEn}</td>
                  <td className="px-4 py-3">
                    <span className={estadoBadge(libro.estado)}>{libro.estado}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      <button
                        onClick={() => { setLibroEditar(libro); setModalOpen(true) }}
                        className="text-xs px-2 py-1 rounded-md border border-gray-200 hover:bg-gray-50"
                      >
                        Editar
                      </button>
                      {libro.estado === 'disponible' && (
                        <>
                          <button
                            onClick={() => handlePrestar(libro.id)}
                            className="text-xs px-2 py-1 rounded-md bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                          >
                            Prestar
                          </button>
                          <button
                            onClick={() => handleReservar(libro.id)}
                            className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                          >
                            Reservar
                          </button>
                        </>
                      )}
                      {libro.estado === 'prestado' && (
                        <button
                          onClick={() => handleDevolver(libro.id)}
                          className="text-xs px-2 py-1 rounded-md bg-yellow-50 text-yellow-700 border border-yellow-200 hover:bg-yellow-100"
                        >
                          Devolver
                        </button>
                      )}
                      {libro.estado === 'reservado' && (
                        <button
                          onClick={() => handleCancelarReserva(libro.id)}
                          className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                        >
                          Cancelar reserva
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(libro.id)}
                        className="text-xs px-2 py-1 rounded-md bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              Página {pagina} de {totalPaginas} — {total} libros
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setPagina(p => Math.max(1, p - 1))}
                disabled={pagina === 1}
                className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40"
              >
                ←
              </button>
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPagina(p)}
                  className={`text-xs px-3 py-1.5 rounded-lg border ${pagina === p ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
                className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <LibroModal
          libro={libroEditar}
          onClose={() => { setModalOpen(false); setLibroEditar(null) }}
          onSave={handleSave}
        />
      )}

      {verPrestamos && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-lg max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-gray-900">Mis préstamos</h2>
              <button
                onClick={() => setVerPrestamos(false)}
                className="text-sm text-gray-500 hover:text-gray-900"
              >
                Cerrar
              </button>
            </div>
            {misPrestamos.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">No tienes préstamos activos</p>
            ) : (
              <div className="flex flex-col gap-2">
                {misPrestamos.map(p => (
                  <div key={p.id} className="border border-gray-100 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-900">{p.tipo === 'prestamo' ? 'Préstamo' : 'Reserva'}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-md ${p.estado === 'activo' ? 'bg-green-50 text-green-700' : p.estado === 'devuelto' ? 'bg-gray-50 text-gray-500' : 'bg-red-50 text-red-700'}`}>
                        {p.estado}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Inicio: {new Date(p.fechaInicio).toLocaleDateString()}
                      {p.fechaFin && ` — Fin: ${new Date(p.fechaFin).toLocaleDateString()}`}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default LibrosPage